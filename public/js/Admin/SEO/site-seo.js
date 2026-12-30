   function updateseo(){
        let site_name = document.getElementById('site_name').value;
        let site_title = document.getElementById('site_title').value;
        let site_tagline = document.getElementById('site_tagline').value;
        let default_meta_title = document.getElementById('default_meta_title').value;
        let default_meta_description = document.getElementById('default_meta_description').value;
       // let default_og_image = document.getElementById('default_og_image').value;
        let hidden_og_image = document.getElementById('hidden_og_image').value;
        let favicon = document.getElementById('favicon').value;
        let google_analytics_id = document.getElementById('google_analytics_id').value;
        let google_search_console = document.getElementById('google_search_console').value;
        let bing_webmaster = document.getElementById('bing_webmaster').value;
        let schema_organization = document.getElementById('schema_organization_input').value;


      
        alert(schema_organization);




        

        let default_og_image = document.getElementById('default_og_image');
        
        
        
        let seoupdatebutton = document.getElementById('seoupdatebutton');
        
        seoupdatebutton.disabled=true
        seoupdatebutton.innerHTML=`
          <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <span role="status">Loading...</span>
        `;
        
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
            formData.append('favicon', favicon);
            formData.append('google_analytics_id', google_analytics_id);
            formData.append('google_search_console', google_search_console);
            formData.append('bing_webmaster', bing_webmaster);
            formData.append('schema_organization', schema_organization);
        
        
        
          $.ajax({
            url : '/admin/update_seo',
            type :'POST',
            processData: false,
            contentType: false,
            data: formData,
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            success:function(response){
             /* $('#site_name').val('');
              $('#site_tagline').val('');
              $('#default_meta_title').val('');
              $('#default_meta_description').val('');
              $('#default_og_image').val('');
              $('#favicon').val('');
              $('#google_analytics_id').val('');
              $('#google_search_console').val('');
              $('#bing_webmaster').val('');
              $('#schema_organization').val('');
              */
              
              seoupdatebutton.disabled=false;
              seoupdatebutton.innerHTML=`
                Save SEO Settings
              `;
          
              var modal = bootstrap.Modal.getInstance($('#name')[0]);
              modal.hide();
             // categoryFetch();
             
             fetch_seo();
              showalert( ' Default SEO date update successful' , '#ffffff', 'faildalert' );
            },
            error:function(xhr,status,error){
              //alert ('Error:'+ xhr.responseText);
                const response = JSON.parse(xhr.responseText);
                seoupdatebutton.disabled=false;
                seoupdatebutton.innerHTML=`
                  Save SEO Settings
                `;
                
                showalert( response.errors , '#ffffff', 'faildalert' );
                
                
                /*Inputerrors.innerHTML = response.message;
                Inputerror.innerHTML = response.errors;
                Inputerror.style.color='red';
                Inputerrors.style.color='red';*/
                console.log(xhr.responseText);
            }
          });
      }
      
      
      function fetch_seo(){
          $.ajax({
            url : '/admin/fetch_seo',
            type :'POST',
            processData: false,
            contentType: false,
           // data: formData,
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            success:function(response){
              $('#site_name').val(response.seo_settings.site_name);
              $('#site_title').val(response.seo_settings.site_title);
              $('#site_tagline').val(response.seo_settings.site_tagline);
              $('#default_meta_title').val(response.seo_settings.default_meta_title);
              $('#default_meta_description').val(response.seo_settings.default_meta_description);
              $('#hidden_og_image').val(response.seo_settings.default_og_image);
              $('#favicon').val(response.seo_settings.favicon);
              $('#google_analytics_id').val(response.seo_settings.google_analytics_id);
              $('#google_search_console').val(response.seo_settings.google_search_console);
              $('#bing_webmaster').val(response.seo_settings.bing_webmaster);
              $('#schema_organization').val(response.seo_settings.schema_organization);
              
              $('previewImage').src = `/storage/${response.seo_settings.default_og_image}`;
              
              let show_seodata = document.getElementById('show_seodata');
            
              show_seodata.innerHTML=`
                <tr>
                  <td>${response.seo_settings.id}</td>
                  <td>${response.seo_settings.site_name}</td>
                  <td>${response.seo_settings.site_title}</td>
                  <td>${response.seo_settings.site_tagline}</td>
                  <td>${response.seo_settings.default_meta_title}</td>
                  <td>${response.seo_settings.default_meta_description}</td>
                  <td><img src='/storage/${response.seo_settings.default_og_image}'</td>
                  <td>${response.seo_settings.favicon}</td>
                  <td>${response.seo_settings.google_analytics_id}</td>
                  <td>${response.seo_settings.bing_webmaster}</td>
                  <td>${response.seo_settings.bing_webmaster}</td>
                  <td id='schema_organization'></td>
                </tr>`;

              

                let schema_organization = document.getElementById('schema_organization');
                schema_organization.textContent = response.seo_settings.schema_organization;


      





            },
            
            error:function(xhr,status,error){
              //alert ('Error:'+ xhr.responseText);
                const response = JSON.parse(xhr.responseText);
                /*Inputerrors.innerHTML = response.message;
                Inputerror.innerHTML = response.errors;
                Inputerror.style.color='red';
                Inputerrors.style.color='red';*/
                console.log(xhr.responseText);
            }
          });
      }
      fetch_seo();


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