
// ======================================================
// PAGE SEO SYSTEM
// ======================================================


// Escape HTML
function pageSeoEscape(value) {
    return $('<div>').text(value ?? '').html();
}


// ======================================================
// 1. INSERT PAGE SEO
// ======================================================

window.pageseoinsert = function() {

    let formData = new FormData();

    formData.append('page_url', $('#page_url').val().trim());
    formData.append('page_meta_title', $('#page_meta_title').val().trim());
    formData.append('page_meta_description', $('#page_meta_description').val().trim());
    formData.append('page_meta_keywords', $('#page_meta_keywords').val().trim());

    let image = $('#page_og_image')[0].files[0];

    if (image) {
        formData.append('page_og_image', image);
    }

    formData.append('page_canonical_url', $('#page_canonical_url').val().trim());
    formData.append('page_robots_meta', $('#page_robots_meta').val());

    sendDataAjax(
        '/admin/pageSEOinsert',
        formData,
        'POST',
        'pageSeoIndex',
        'Nan',
        'pageSEOInsertButton',
        'Save SEO Settings',
        'page_seo_model'
    );

  document.querySelectorAll('#page_seo_model .form-control')
    .forEach(input => {
        input.value = '';
    });
  
};


// ======================================================
// 2. FETCH PAGE SEO
// ======================================================

window.pageSeoIndex = function() {

    fetchDataAjax(
        '/admin/page_fetch_seo',
        'POST',
        'pageSeoShowData',
        'pageSeoFetchError'
    );

};


// ======================================================
// 3. SHOW SEO DATA
// ======================================================

window.pageSeoShowData = function(response) {


 // সার্ভার থেকে আসা SEO ডেটা সংরক্ষণ
    window.pageSeoData = response.page_seo_settings || [];

  
    $('#page_show_seodata').empty();

    $.each(response.page_seo_settings, function(index, seo) {

        let image = seo.og_image
            ? '/storage/' + seo.og_image
            : '';

        $('#page_show_seodata').append(`

            <tr>

                <td>${seo.id}</td>

                <td>${pageSeoEscape(seo.page_url)}</td>

                <td>${pageSeoEscape(seo.meta_title)}</td>

                <td>${pageSeoEscape(seo.meta_description)}</td>

                <td>${pageSeoEscape(seo.meta_keywords)}</td>

                <td>
                    ${image
                        ? `<img src="${image}" width="70" alt="OG Image">`
                        : 'No Image'
                    }
                </td>

                <td>${pageSeoEscape(seo.canonical_url)}</td>

                <td>${pageSeoEscape(seo.robots_meta)}</td>

                <td>

                    <button
                        type="button"
                        class="buttontext pageSeoEditBtn"
                        data-id="${seo.id}">

                        <i class="bi bi-pencil-square"></i>

                    </button>


                    <button
                        type="button"
                        class="buttontext pageSeoDeleteBtn"
                        data-id="${seo.id}">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

        `);

    });

};


// Fetch error callback
window.pageSeoFetchError = function(xhr) {
    console.error('Page SEO Fetch Error:', xhr.responseText);
};


// ======================================================
// 4. EDIT BUTTON CLICK
// ======================================================

$(document).on('click', '.pageSeoEditBtn', function() {

    let id = $(this).data('id');

    // Find current SEO data from the table response
    let row = $(this).closest('tr');

    let formData = {
        id: id
    };

    // Store selected ID
    $('#editPageSeoId').val(id);

    // Load fields using the stored data
    let seo = window.pageSeoData?.find(item => item.id == id);

    if (!seo) {
        console.error('SEO data not found');
        return;
    }

    $('#edit_page_url').val(seo.page_url);
    $('#edit_page_meta_title').val(seo.meta_title);
    $('#edit_page_meta_description').val(seo.meta_description);
    $('#edit_page_meta_keywords').val(seo.meta_keywords);
    $('#edit_page_canonical_url').val(seo.canonical_url);
    $('#edit_page_robots_meta').val(seo.robots_meta);

    // Show existing image
    let image = seo.og_image
        ? '/storage/' + seo.og_image
        : '';

    $('#editPageSeoPreview').attr('src', image);

    // Reset new image input
    $('#edit_page_og_image').val('');

    // Open single edit modal
    bootstrap.Modal.getOrCreateInstance(
        document.getElementById('edit_page_seo_model')
    ).show();

});


// ======================================================
// 5. UPDATE PAGE SEO
// ======================================================

window.editpageseo = function() {

    let id = $('#editPageSeoId').val();

    let formData = new FormData();

    formData.append('id', id);

    formData.append('page_url', $('#edit_page_url').val().trim());

    formData.append('page_meta_title', $('#edit_page_meta_title').val().trim());

    formData.append('page_meta_description', $('#edit_page_meta_description').val().trim());

    formData.append('page_meta_keywords', $('#edit_page_meta_keywords').val().trim());

    formData.append('page_canonical_url', $('#edit_page_canonical_url').val().trim());

    formData.append('page_robots_meta', $('#edit_page_robots_meta').val());

    let image = $('#edit_page_og_image')[0].files[0];

    if (image) {
        formData.append('edit_page_og_image', image);
    }

    sendDataAjax(
        '/admin/editpageSEOinsert',
        formData,
        'POST',
        'pageSeoIndex',
        'Nan',
        'editPageSeoSaveButton',
        'Save Changes',
        'edit_page_seo_model'
    );

};


// ======================================================
// 6. DELETE BUTTON CLICK
// ======================================================

$(document).on('click', '.pageSeoDeleteBtn', function() {

    let id = $(this).data('id');

    $('#deletePageSeoId').val(id);

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById('delete_page_seo_model')
    ).show();

});


// ======================================================
// 7. DELETE PAGE SEO
// ======================================================

window.deletepageseo = function() {

    let id = $('#deletePageSeoId').val();

    let formData = new FormData();

    formData.append('deleteid', id);

    sendDataAjax(
        '/admin/deletepageSEO',
        formData,
        'POST',
        'pageSeoIndex',
        'Nan',
        'deletePageSeoButton',
        'Delete',
        'delete_page_seo_model'
    );

};


// ======================================================
// 8. PAGE LOAD
// ======================================================

$(document).ready(function() {
    pageSeoIndex();
});
