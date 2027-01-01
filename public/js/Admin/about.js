$(document).ready(function () {

    $('#aboutUpdateBtn').on('click', function () {

        let form = document.getElementById('aboutForm');

        let formData = new FormData(form);

        formData.set(
            'status',
            $('input[name="status"]').is(':checked') ? 1 : 0
        );

      /*  fetchDataAjax(
            '/admin/about/update',
            'post',
            formData,
            'Nan'
        );*/

      sendDataAjax('/admin/about/update',formData,'post','brandFetch','Nan','insertBrand','Add new','brandCreateForm');
    });

});