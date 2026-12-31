   async function updateseo(){
        let site_name = document.getElementById('site_name').value;
        let site_title = document.getElementById('site_title').value;
        let site_tagline = document.getElementById('site_tagline').value;
        let default_meta_title = document.getElementById('default_meta_title').value;
        let default_meta_description = document.getElementById('default_meta_description').value;
       // let default_og_image = document.getElementById('default_og_image').value;
        let hidden_og_image = document.getElementById('hidden_og_image').value;
        
     // Favicon
    let favicon = $('#favicon')[0].files[0];

    let compressedBlob = null;

    if (favicon) {
        compressedBlob = await compressForFavicon(favicon);
    }
     
        let google_analytics_id = document.getElementById('google_analytics_id').value;
        let google_search_console = document.getElementById('google_search_console').value;
        let bing_webmaster = document.getElementById('bing_webmaster').value;
        let schema_organization = document.getElementById('schema_organization_input').value;

        let default_og_image = document.getElementById('default_og_image');

        let seoupdatebutton = document.getElementById('seoupdatebutton');
        
      
         let formData = new FormData();
            
            
             if ( default_og_image.files.length > 0 ) {
                    formData.append('default_og_image', default_og_image.files[0]);
                }
   
            formData.append('site_name', site_name);
            formData.append('site_title', site_title);
            formData.append('site_tagline', site_tagline);
            formData.append('default_meta_title', default_meta_title);
            formData.append('default_meta_description', default_meta_description);
           // formData.append('default_og_image', $('#default_og_image')[0].files[0]);
            formData.append('hidden_og_image', hidden_og_image);
             if (compressedBlob) {
                  formData.append('favicon', compressedBlob, favicon.name);
              }
     
            formData.append('google_analytics_id', google_analytics_id);
            formData.append('google_search_console', google_search_console);
            formData.append('bing_webmaster', bing_webmaster);
            formData.append('schema_organization', schema_organization);
        
            sendDataAjax('/admin/update_seo',formData,'post','indexSiteSeo','Nan','seoupdatebutton','Save SEO','site_seo_model');
    
      }

    window.indexSiteSeo = function(){
        fetchDataAjax('/admin/fetch_seo','post','siteSeoData','Nan');
    }
      
    window.siteSeoData = function( response ){
         
              $('#site_name').val(response.seo_settings.site_name);
              $('#site_title').val(response.seo_settings.site_title);
              $('#site_tagline').val(response.seo_settings.site_tagline);
              $('#default_meta_title').val(response.seo_settings.default_meta_title);
              $('#default_meta_description').val(response.seo_settings.default_meta_description);
              $('#hidden_og_image').val(response.seo_settings.default_og_image);
           //   $('#favicon').val(response.seo_settings.favicon);
              $('#faviconPreview').attr('src', response.seo_settings.favicon ? '/storage/' + response.seo_settings.favicon  : '');
              $('#google_analytics_id').val(response.seo_settings.google_analytics_id);
              $('#google_search_console').val(response.seo_settings.google_search_console);
              $('#bing_webmaster').val(response.seo_settings.bing_webmaster);
              $('#schema_organization_input').val(response.seo_settings.schema_organization);
              
              $('#previewImage').attr('src', `/storage/${response.seo_settings.default_og_image}`);
              
              let show_seodata = document.getElementById('show_seodata');
            
              show_seodata.innerHTML=`
                <tr>
                  <td>${response.seo_settings.id}</td>
                  <td>${response.seo_settings.site_name}</td>
                  <td>${response.seo_settings.site_title}</td>
                  <td>${response.seo_settings.site_tagline}</td>
                  <td>${response.seo_settings.default_meta_title}</td>
                  <td>${response.seo_settings.default_meta_description}</td>
                  <td><img src='/storage/${response.seo_settings.default_og_image}' height='100'></td>
                  <td><img src='/storage/${response.seo_settings.favicon}'></td>
                  <td>${response.seo_settings.google_analytics_id}</td>
                  <td>${response.seo_settings.bing_webmaster}</td>
                  <td>${response.seo_settings.bing_webmaster}</td>
                  <td id='schema_organization'></td>
                </tr>`;

                let schema_organization = document.getElementById('schema_organization');
                schema_organization.textContent = response.seo_settings.schema_organization;

      }
      indexSiteSeo();
compressForFavicon = function(file) {
    return new Promise((resolve, reject) => {

        // ICO সরাসরি আপলোড হবে
        if (file.type === 'image/x-icon' ||
            file.name.toLowerCase().endsWith('.ico')) {
            resolve(file);
            return;
        }

        const img = new Image();
        const objectURL = URL.createObjectURL(file);

        img.src = objectURL;

        img.onload = () => {

            const canvas = document.createElement('canvas');

            const MAX_SIZE = 256;

            let width = img.width;
            let height = img.height;

            const scale = Math.min(
                MAX_SIZE / width,
                MAX_SIZE / height,
                1
            );

            width = Math.round(width * scale);
            height = Math.round(height * scale);

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext('2d');

            ctx.drawImage(img, 0, 0, width, height);

            canvas.toBlob((blob) => {

                URL.revokeObjectURL(objectURL);

                if (!blob) {
                    reject(new Error('Favicon compression failed'));
                    return;
                }

                resolve(blob);

            }, file.type, file.type === 'image/png' ? undefined : 0.8);
        };

        img.onerror = () => {
            URL.revokeObjectURL(objectURL);
            reject(new Error('Invalid favicon image'));
        };
    });
};

 document.getElementById('default_og_image').addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const previewImage = document.getElementById('previewImage');
                previewImage.src = e.target.result;
                previewImage.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
      });