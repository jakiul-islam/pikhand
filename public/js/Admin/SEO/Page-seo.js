      // page seo insert 
      function pageseoinsert(){
        let page_url = document.getElementById('page_url').value;
        let page_meta_title = document.getElementById('page_meta_title').value;
        let page_meta_description = document.getElementById('page_meta_description').value;
        let page_meta_keywords = document.getElementById('page_meta_keywords').value;
        let page_og_image = document.getElementById('page_og_image').value;
        let page_canonical_url = document.getElementById('page_canonical_url').value;
        let page_robots_meta = document.getElementById('page_robots_meta').value;
        
        
        let pageSEOInsertButton = document.getElementById('pageSEOInsertButton');
        
        pageSEOInsertButton.disabled=true
        pageSEOInsertButton.innerHTML=`
          <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <span role="status">Loading...</span>
        `;
        
         let formData = new FormData();
              
            formData.append('page_url', page_url);
            formData.append('page_meta_title', page_meta_title);
            formData.append('page_meta_description', page_meta_description);
            formData.append('page_meta_keywords', page_meta_keywords);
            formData.append('page_og_image',  $('#page_og_image')[0].files[0]);
            formData.append('page_canonical_url', page_canonical_url);
            formData.append('page_robots_meta', page_robots_meta);
        
        sendDataAjax('/admin/pageSEOinsert',formData,'post','pageSeoIndex','Nan','pageSEOInsertButton','Save SEO','page_seo_model');
        
        
          $.ajax({
            url : '/admin/pageSEOinsert',
            type :'POST',
            processData: false,
            contentType: false,
            data: formData,
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            success:function(response){
             
             
              pageSEOInsertButton.disabled=false;
              pageSEOInsertButton.innerHTML=`
                Save SEO Settings
              `;
          
              var modal = bootstrap.Modal.getInstance($('#page_seo_model')[0]);
              modal.hide();
             // categoryFetch();
             
             page_fetch_seo();
             
               showalert( 'Insert successfull', '#ffffff', 'pageSuccessfullalert' );
             
            },
            error:function(xhr,status,error){
              //alert ('Error:'+ xhr.responseText);
                const response = JSON.parse(xhr.responseText);
                pageSEOInsertButton.disabled=false;
                pageSEOInsertButton.innerHTML=`
                  Save SEO Settings
                `;
                
                /*Inputerrors.innerHTML = response.message;
                Inputerror.innerHTML = response.errors;
                Inputerror.style.color='red';
                Inputerrors.style.color='red';*/
                console.log(xhr.responseText);
                showalert( response.errors , '#ffffff', 'pagefaildalert' );
            }
          });
      }
      
      function page_fetch_seo(){
        $('.editor-modal').remove(); 
          $.ajax({
            url : '/admin/page_fetch_seo',
            type :'POST',
            processData: false,
            contentType: false,
           // data: formData,
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            success:function(response){
             $('#page_show_seodata').html('');
              $.each(response.page_seo_settings, function(index, seo_setting) {
                
                let editeId = `edite${index}`;
                let DelmodalId = `DelModal${seo_setting.id}`;
                
                $('#page_show_seodata').append(`
                  <tr>
                    <td>${seo_setting.id}</td>
                    <td>${seo_setting.page_url}</td>
                    <td>${seo_setting.meta_title}</td>
                    <td>${seo_setting.meta_description}</td>
                    <td>${seo_setting.meta_keywords}</td>
                    <td><img src='/storage/${seo_setting.og_image}'></td>
                    <td>${seo_setting.canonical_url}</td>
                    <td>${seo_setting.robots_meta}</td>
                    <td>
                      <button type="button" class="buttontext" data-bs-toggle="modal" data-bs-target="#${editeId}"><i class="bi bi-pencil-square"></i></button>
                      <button type="button" class="buttontext" data-bs-toggle="modal" data-bs-target="#${DelmodalId}"> <i class="bi  bi-trash"></i> </button>
                    </td>
                  </tr>
                `);
                  
                  
                $('body').append(`
                 
                  <div class="modal fade editor-modal  editeModel" id="${editeId}" tabindex="-1" aria-labelledby="${editeId}Label" aria-hidden="true">
                    <div class="modal-dialog">
                      <div class="modal-content">
                        <div class="modal-header">
                          <h1 class="modal-title fs-5"
                          id="${editeId}Label">edite this page seo </h1>
                          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                        
                        
                          <table>
                            <tr>
                              <td><label for="site_name">Page URL</label></td>
                              <td><input type="text" class="form-control" id="page_url_${seo_setting.id}" value="${seo_setting.page_url}"
                              placeholder="/about-us" ></td>
                            </tr>
                            <tr>
                              <td><label for="site_tagline">Meta title</label></td>
                              <td><input type="text" value="${seo_setting.meta_title}" class="form-control" id="page_meta_title_${seo_setting.id}"></td>
                            </tr>
                            <tr>
                              <td><label for="page_meta_description">Meta description</label></td>
                              <td><textarea id='page_meta_description_${seo_setting.id}' class="form-control" rows="3">${seo_setting.meta_description}</textarea></td>
                            </tr>
                            <tr>
                              <td><label for="page_meta_keywords">Meta Keywords</label></td>
                              <td><textarea  class="form-control" id="page_meta_keywords_${seo_setting.id}" rows="3">${seo_setting.meta_keywords}</textarea></td>
                            </tr>
                            <tr>
                              <td><label for="page_og_image">OG Image (URL)</label></td>
                              <td><input type="file" id="page_og_image_${seo_setting.id}"  class="form-control ">
                                <input type='hidden' id='old_page_og_image_${seo_setting.id}' value='${seo_setting.og_image}'>
                                <img id="previewImage_${seo_setting.id}" src="/storage/${seo_setting.og_image}" alt="Image Preview" style="max-width: 200px; max-height:100px; ">
                              </td>
                            </tr>
                            <tr>
                              <td><label for="page_canonical_url">Canonical URL</label></td>
                              <td><input type="text" value="${seo_setting.canonical_url}"  id="page_canonical_url_${seo_setting.id}" class="form-control" placeholder="https://example.com/about-us" ></td>
                            </tr>
                            <tr>
                              <td><label for="page_robots_meta">Robots Meta</label></td>
                              <td>
                                <select id='page_robots_meta_${seo_setting.id}' class="form-control">
                                  <option ${ seo_setting.robots_meta === "index, follow" ? 'selected' : '' }  value="index, follow">index, follow</option>
                                  <option ${ seo_setting.robots_meta ===  "noindex, follow" ? 'selected' : '' } value="noindex,follow">noindex, follow</option>
                                  <option ${ seo_setting.robots_meta ===  "index, nofollow" ? 'selected' : '' } value="index, nofollow">index, nofollow</option>
                                  <option ${ seo_setting.robots_meta ===  "noindex, nofollow" ? 'selected' : '' } value="noindex, nofollow">noindex, nofollow</option>
                                </select>
                              </td>
                            </tr>
                          </table>
                        </div>
                        
                        
                        <div class="modal-footer">
                          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                          <button type="button" onclick="editpageseo( '${seo_setting.id}' );" id='EditeSaveButton_${seo_setting.id}' class="btn btn-primary editebutton">Save changes</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                
                  
                  <div class="modal fade deleteModel editor-modal" id="${DelmodalId}" tabindex="-1" aria-labelledby="${DelmodalId}Label" aria-hidden="true">
                    <div class="modal-dialog">
                      <div class="modal-content">
                        <div class="modal-header">
                          <h1 class="modal-title fs-5 animate-border"  style='margin:auto;  padding:  0px, 6px , 0px , 6px ; border-radius:50%; '  id="${DelmodalId}Label"><i style='font-size:50px;' class='bi bi-trash'  ></i></h1>
                        </div>
                        <div class="modal-body">
                          <input type='hidden' id='deleteId_${seo_setting.id}' value='${seo_setting.id}'>
                          <h4>Are you sure you want to delete this category?</h4>
                        </div>
                        <div class="modal-footer">
                          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                          <button type="button" id="deletebutton_${seo_setting.id}" onclick="deletepageseo( '${seo_setting.id}' );"class="btn btn-danger deletebutton${seo_setting.id}">delete</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  
                `);
     
              });
              
              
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
      page_fetch_seo();
      
      
      // edite page seo setting
      
      function editpageseo( id ){
        let page_url = document.getElementById('page_url_'+id).value;
        let page_meta_title = document.getElementById('page_meta_title_'+id).value;
        let page_meta_description = document.getElementById('page_meta_description_'+id).value;
        let page_meta_keywords = document.getElementById('page_meta_keywords_'+id).value;
        let old_page_og_image = document.getElementById('old_page_og_image_'+id).value;
        let page_og_image = document.getElementById('page_og_image_'+id);
        let page_canonical_url = document.getElementById('page_canonical_url_'+id).value;
        let page_robots_meta = document.getElementById('page_robots_meta_'+id).value;
      
   
        let EditeSaveButton = document.getElementById('EditeSaveButton_'+id);
        
      
        
        EditeSaveButton.disabled=true
        EditeSaveButton.innerHTML=`
          <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <span role="status">Loading...</span>
        `;
        
         let formData = new FormData();
            
            if ( page_og_image.files.length > 0 ) {
              formData.append('edit_page_og_image', page_og_image.files[0]);
            }
            
            
            formData.append('id', id);
            formData.append('page_url', page_url);
            formData.append('page_meta_title', page_meta_title);
            formData.append('page_meta_description', page_meta_description);
            formData.append('page_meta_keywords', page_meta_keywords);
            formData.append('old_page_og_image', old_page_og_image);
            //formData.append('edit_page_og_image', page_og_image );
            formData.append('page_canonical_url', page_canonical_url);
            formData.append('page_robots_meta', page_robots_meta);
            
        
   
        
          $.ajax({
            url : '/admin/editpageSEOinsert',
            type :'POST',
            processData: false,
            contentType: false,
            data: formData,
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            success:function(response){
             
             
              EditeSaveButton.disabled=false;
              EditeSaveButton.innerHTML=`
                Save changes
              `;
          
              var modal = bootstrap.Modal.getInstance(document.querySelector('.editeModel.show'));
               modal.hide();
             // categoryFetch();
             
             page_fetch_seo();
             
               showalert( 'update  successfull', '#ffffff', 'pageSuccessfullalert' );
             
            },
            error:function(xhr,status,error){
              //alert ('Error:'+ xhr.responseText);
                const response = JSON.parse(xhr.responseText);
                EditeSaveButton.disabled=false;
                EditeSaveButton.innerHTML=`
                  Save changes
                `;
                
                alert(xhr.responseText);
                
                /*Inputerrors.innerHTML = response.message;
                Inputerror.innerHTML = response.errors;
                Inputerror.style.color='red';
                Inputerrors.style.color='red';*/
                console.log(xhr.responseText);
                showalert( response.errors , '#ffffff', 'pagefaildalert' );
            }
          });
      }
      
      //delete page seo
      
      function deletepageseo( deleteid  ){
        
        
        let deletebutton = document.getElementById('deletebutton_'+deleteid);
        
        deletebutton.disabled=true
        deletebutton.innerHTML=`
          <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <span role="status">Loading...</span>
        `;
        
         let formData = new FormData();
         
          formData.append('deleteid', deleteid);
      
          $.ajax({
            url : '/admin/deletepageSEO',
            type :'POST',
            processData: false,
            contentType: false,
            data: formData,
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            success:function(response){
            
              deletebutton.disabled=false;
              deletebutton.innerHTML=`
                delete
              `;
          
              var modal = bootstrap.Modal.getInstance(document.querySelector('.deleteModel.show'));
               modal.hide();
             // categoryFetch();
             
             page_fetch_seo();
             
               showalert( 'page seo delete successfull', '#ffffff', 'pageSuccessfullalert' );
             
            },
            error:function(xhr,status,error){
              //alert ('Error:'+ xhr.responseText);
                const response = JSON.parse(xhr.responseText);
                deletebutton.disabled=false;
                deletebutton.innerHTML=`
                  delete
                `;
                
               // alert(xhr.responseText);
                
                /*Inputerrors.innerHTML = response.message;
                Inputerror.innerHTML = response.errors;
                Inputerror.style.color='red';
                Inputerrors.style.color='red';*/
                console.log(xhr.responseText);
                showalert( response.errors , '#ffffff', 'pagefaildalert' );
            }
          });
        
      }
   