
/* ==========================================
   SEO SETTINGS UPDATE
========================================== */

async function updateseo() {
  try {
    // Get basic website information
    let site_name = document.getElementById('site_name').value;
    let site_title = document.getElementById('site_title').value;
    let site_tagline = document.getElementById('site_tagline').value;

    // Get default meta information
    let default_meta_title = document.getElementById('default_meta_title').value;
    let default_meta_description = document.getElementById('default_meta_description').value;

    // Get existing OG image path
    let hidden_og_image = document.getElementById('hidden_og_image').value;

    // Get favicon file
    let favicon = $('#favicon')[0].files[0];

    // Compress favicon before uploading
    let compressedBlob = null;

    if (favicon) {
        compressedBlob = await compressForFavicon(favicon);
    }

    // Get SEO verification and analytics information
    let google_analytics_id = document.getElementById('google_analytics_id').value;
    let google_search_console = document.getElementById('google_search_console').value;
    let bing_webmaster = document.getElementById('bing_webmaster').value;

    // Get organization structured data
    let schema_organization = document.getElementById('schema_organization_input').value;

    // Get OG image input and update button
    let default_og_image = document.getElementById('default_og_image');
    let seoupdatebutton = document.getElementById('seoupdatebutton');

    // Create FormData for text and image uploads
    let formData = new FormData();

    // Append new OG image if selected
    if (default_og_image.files.length > 0) {
        formData.append('default_og_image', default_og_image.files[0]);
    }

    // Append website information
    formData.append('site_name', site_name);
    formData.append('site_title', site_title);
    formData.append('site_tagline', site_tagline);

    // Append default meta information
    formData.append('default_meta_title', default_meta_title);
    formData.append('default_meta_description', default_meta_description);

    // Append existing OG image path
    formData.append('hidden_og_image', hidden_og_image);

    // Append compressed favicon if selected
    if (compressedBlob) {
        formData.append('favicon', compressedBlob, favicon.name);
    }

    // Append analytics and webmaster verification settings
    formData.append('google_analytics_id', google_analytics_id);
    formData.append('google_search_console', google_search_console);
    formData.append('bing_webmaster', bing_webmaster);

    // Append organization schema
    formData.append('schema_organization', schema_organization);

    // Send SEO settings to Laravel backend
    sendDataAjax(
        '/admin/update_seo',
        formData,
        'post',
        'indexSiteSeo',
        'Nan',
        'seoupdatebutton',
        'Save SEO',
        'site_seo_model'
    );

   } catch (error) {

        // Handle favicon compression errors
        console.error('SEO Update Error:', error);

        alert('Favicon compression failed: ' + error.message);

    }


  
  
}


/* ==========================================
   FETCH SEO SETTINGS
========================================== */

// Request existing SEO settings from Laravel
window.indexSiteSeo = function () {

    fetchDataAjax(
        '/admin/fetch_seo',
        'post',
        'siteSeoData',
        'Nan'
    );
};


/* ==========================================
   DISPLAY SEO SETTINGS
========================================== */

window.siteSeoData = function (response) {

    // Populate website information fields
    $('#site_name').val(response.seo_settings.site_name);
    $('#site_title').val(response.seo_settings.site_title);
    $('#site_tagline').val(response.seo_settings.site_tagline);

    // Populate default meta information
    $('#default_meta_title').val(response.seo_settings.default_meta_title);
    $('#default_meta_description').val(response.seo_settings.default_meta_description);

    // Store existing OG image path
    $('#hidden_og_image').val(response.seo_settings.default_og_image);

    // Display existing favicon preview
    $('#faviconPreview').attr(
        'src',
        response.seo_settings.favicon
            ? '/storage/' + response.seo_settings.favicon
            : ''
    );

    // Populate analytics and webmaster settings
    $('#google_analytics_id').val(response.seo_settings.google_analytics_id);
    $('#google_search_console').val(response.seo_settings.google_search_console);
    $('#bing_webmaster').val(response.seo_settings.bing_webmaster);

    // Populate organization schema textarea
    $('#schema_organization_input').val(
        response.seo_settings.schema_organization
    );

    // Display existing OG image preview
    $('#previewImage').attr(
        'src',
        response.seo_settings.default_og_image
            ? `/storage/${response.seo_settings.default_og_image}`
            : ''
    );

    // Get SEO table container
    let show_seodata = document.getElementById('show_seodata');

    // Generate SEO settings table row
    // show_seodata.innerHTML = `
    //     <tr>
    //         <td>${response.seo_settings.id}</td>
    //         <td>${response.seo_settings.site_name}</td>
    //         <td>${response.seo_settings.site_title}</td>
    //         <td>${response.seo_settings.site_tagline}</td>
    //         <td>${response.seo_settings.default_meta_title}</td>
    //         <td>${response.seo_settings.default_meta_description}</td>

    //         <td>
    //             <img
    //                 src="/storage/${response.seo_settings.default_og_image}"
    //                 height="100"
    //                 alt="Default OG Image"
    //             >
    //         </td>

    //         <td>
    //             <img
    //                 src="/storage/${response.seo_settings.favicon}"
    //                 alt="Website Favicon"
    //             >
    //         </td>

    //         <td>${response.seo_settings.google_analytics_id}</td>
    //         <td>${response.seo_settings.google_search_console}</td>
    //         <td>${response.seo_settings.bing_webmaster}</td>
    //         <td id="schema_organization"></td>
    //     </tr>
    // `;



// Get SEO table container
let show_seodata = document.getElementById('show_seodata');

// Clear previous table data
show_seodata.replaceChildren();

// Create table row
let tr = document.createElement('tr');

// Define table data
let seoData = [
    response.seo_settings.id,
    response.seo_settings.site_name,
    response.seo_settings.site_title,
    response.seo_settings.site_tagline,
    response.seo_settings.default_meta_title,
    response.seo_settings.default_meta_description,
    response.seo_settings.google_analytics_id,
    response.seo_settings.google_search_console,
    response.seo_settings.bing_webmaster,
    response.seo_settings.schema_organization
];

// Create table cells using textContent
seoData.forEach(value => {

    let td = document.createElement('td');

    td.textContent = value ?? '';

    tr.appendChild(td);

});

// Create OG image cell
let ogImageTd = document.createElement('td');
let ogImage = document.createElement('img');

ogImage.src = response.seo_settings.default_og_image
    ? `/storage/${response.seo_settings.default_og_image}`
    : '';

ogImage.height = 100;
ogImage.alt = 'Default OG Image';

ogImageTd.appendChild(ogImage);
tr.appendChild(ogImageTd);

// Create favicon cell
let faviconTd = document.createElement('td');
let faviconImage = document.createElement('img');

faviconImage.src = response.seo_settings.favicon
    ? `/storage/${response.seo_settings.favicon}`
    : '';

faviconImage.alt = 'Website Favicon';

faviconTd.appendChild(faviconImage);
tr.appendChild(faviconTd);

// Append completed row to table
show_seodata.appendChild(tr);







  
    // Display organization schema as plain text
    let schema_organization_element = document.getElementById('schema_organization');

    schema_organization_element.textContent =
        response.seo_settings.schema_organization;

};


/* ==========================================
   INITIALIZE SEO SETTINGS
========================================== */

// Load SEO settings when the page initializes
indexSiteSeo();


/* ==========================================
   FAVICON COMPRESSION
========================================== */

compressForFavicon = function (file) {

    return new Promise((resolve, reject) => {

        // Upload ICO files without compression
        if (
            file.type === 'image/x-icon' ||
            file.name.toLowerCase().endsWith('.ico')
        ) {
            resolve(file);
            return;
        }

        // Create image object and temporary URL
        const img = new Image();
        const objectURL = URL.createObjectURL(file);

        img.src = objectURL;

        // Compress image after loading
        img.onload = () => {

            const canvas = document.createElement('canvas');

            // Set maximum favicon dimensions
            const MAX_SIZE = 256;

            let width = img.width;
            let height = img.height;

            // Calculate proportional scaling
            const scale = Math.min(
                MAX_SIZE / width,
                MAX_SIZE / height,
                1
            );

            width = Math.round(width * scale);
            height = Math.round(height * scale);

            // Set canvas dimensions
            canvas.width = width;
            canvas.height = height;

            // Draw image onto canvas
            const ctx = canvas.getContext('2d');

            ctx.drawImage(img, 0, 0, width, height);

            // Convert canvas image into compressed Blob
            canvas.toBlob((blob) => {

                // Release temporary object URL
                URL.revokeObjectURL(objectURL);

                if (!blob) {
                    reject(new Error('Favicon compression failed'));
                    return;
                }

                resolve(blob);

            }, file.type, file.type === 'image/png' ? undefined : 0.8);

        };

        // Handle invalid image files
        img.onerror = () => {

            URL.revokeObjectURL(objectURL);

            reject(new Error('Invalid favicon image'));
        };

    });
};


/* ==========================================
   OG IMAGE LIVE PREVIEW
========================================== */

// Listen for OG image selection
document.getElementById('default_og_image').addEventListener(
    'change',
    function (event) {

        // Get selected image file
        const file = event.target.files[0];

        if (file) {

            // Read selected image
            const reader = new FileReader();

            reader.onload = function (e) {

                // Update image preview
                const previewImage = document.getElementById('previewImage');

                previewImage.src = e.target.result;
                previewImage.style.display = 'block';

            };

            reader.readAsDataURL(file);
        }

    }
);
