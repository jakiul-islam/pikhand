<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Pikhand admin panel</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
     <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <meta name="csrf-token" content="{{ csrf_token() }}"> 
  <style>
      *{
          box-sizing: border-box;
      }
      .main-contain{
          margin: 10px;
      }
      @media (min-width:992px){
          .main-contain{
          margin-left: 400px;
         }
      }
      .edit-button{
          position:absolute;
          right: 10px;
          bottom:10px;
      }
      .name-1{
          display: inline-block;
      }
      .name-2{
          padding: 10px;
          border:1px solid black;
          margin: 10px;
          position: relative;
      }
      .alartdiv{
        z-index: 1300;
        background-color: rgba(0, 0, 0, 0.6);
        border-radius: 30px;
        display:block;
        line-height: 1;
        width: auto;
        padding:10px;
        font-size: 20px;
        margin-top: 10px;
        margin-bottom: 10px;
        display:none;
      }
      .buttontext{
        background: none;
        border: none;
        color:#ffffff;
      }
      </style>
    </style>
  </head>
  
  <body>
   @include("Admin.Include.Header")
   <div class="main-contain">
       <div class="name-2">
           <h1>Site-wide SEO Settings</h1>
           <h3 onclick="fetch_seo();" style="width:300px;" class="alartdiv" id='faildalert'>successfull</h3>
           <button class="edit-button" type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#name">
            Change
         </button>
       </div>
       
       <!-- prodect show table -->
      <div style="overflow:auto; width:100%;">
        <table class="table table-dark table-hover">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Site Name</th>
              <th scope="col">Site Title</th>
              <th scope="col">Tagline</th>
              <th scope="col">Default Meta Title</th>
              <th scope="col">Default Meta Description</th>
              <th scope="col">Default OG Image</th>
              <th scope="col">Favicon</th>
              <th scope="col">Google Analytics ID</th>
              <th scope="col">Search Console Code</th>
              <th scope="col">Webmaster Code</th>
              <th scope="col">Schema Organization JSON</th>
            </tr>
          </thead>
          <tbody class="table-group-divider" id='show_seodata'>
            <tr>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!--page seo setting -->
      <div class="name-2">
          <h1>Add Page SEO</h1>
           <h3 class="alartdiv" style='width:300px;'
           id='pageSuccessfullalert'></h3>
           <button class="edit-button" type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#page_seo_model">
            Change
         </button>
      </div>
      
      
      <div style="overflow:auto; width:100%;">
        <table class="table table-dark table-hover">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Page URL</th>
              <th scope="col">Meta title</th>
              <th scope="col">Meta description</th>
              <th scope="col">Meta Keywords</th>
              <th scope="col">OG Image (URL)</th>
              <th scope="col">Canonical URL</th>
              <th scope="col">Robots Meta</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody class="table-group-divider" id='page_show_seodata'>
            <tr>
            </tr>
          </tbody>
        </table>
      </div>
      
   </div>
   <!-- all model site -->
   <!-- Modal -->
        <div class="modal fade" id="name" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
               <h1 class="modal-title fs-5" id="exampleModalLabel">Insert Site-wide SEO Settings</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                    <table>
                      <tr>
                        <td><label for="site_name">Site Name</label></td>
                        <td><input type="text" class="form-control" id="site_name" ><td>
                      </tr>
                      <tr>
                        <td><label for="site_title">Site Title</label></td>
                        <td><input type="text" class="form-control" id="site_title" ><td>
                      </tr>
                      <tr>
                        <td><label for="site_tagline">Site Tagline</label></td>
                        <td><input type="text" class="form-control" id="site_tagline"></td>
                      </tr>
                      <tr>
                        <td><label for="default_meta_title">Default Meta Title</label></td>
                        <td><input type="text" class="form-control" id="default_meta_title"></td>
                      </tr>
                      <tr>
                        <td><label for="default_meta_description">Default Meta
                        Description</label></td>
                        <td><textarea class="form-control" id="default_meta_description" rows="3"></textarea></td>
                      </tr>
                      <tr>
                        <td><label for="default_og_image">Default Graph Image</label></td>
                        <input type="hidden" class="form-control" id="hidden_og_image" >
                        <td><input type="file" class="form-control .default_og_image" id="default_og_image" >
                        <img id="previewImage" src="" alt="Image Preview" style="max-width: 200px; max-height:100px; ">
                        </td>
                      </tr>
                      <tr>
                        <td><label for="favicon">Favicon (URL)</label></td>
                        <td><input type="text" class="form-control" id="favicon" ></td>
                      </tr>
                      <tr>
                        <td><label for="google_analytics_id">Google Analytics ID</label></td>
                        <td><input type="text" class="form-control" id="google_analytics_id" ></td>
                      </tr>
                      <tr>
                        <td><label for="google_search_console">Google Search Console Verification Code</label></td>
                        <td><input type="text" class="form-control" id="google_search_console" ></td>
                      </tr>
                      <tr>
                        <td><label for="bing_webmaster">Bing Webmaster Verification Code</label></td>
                        <td><input type="text" class="form-control" id="bing_webmaster" ></td>
                      </tr>
                      <tr>
                        <td><label for="schema_organization_input">Schema Organization JSON-LD</label></td>
                        <td><textarea class="form-control" id="schema_organization_input" rows="5"></textarea></td>
                      </tr>
                    </table>
                    
                       <div class="alartdiv"  id='faildalert'>
                      </div>
                      
                    <button onclick="updateseo();" id='seoupdatebutton' type="submit">Save SEO Settings</button>
                </form>
              
              
            </div>
          </div>
        </div>
        </div>
        
  <!--   page seo model   -->
        <div class="modal fade" id="page_seo_model" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
               <h1 class="modal-title fs-5" id="exampleModalLabel">Add Page SEO</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                    <table>
                      <tr>
                        <td><label for="site_name">Page URL</label></td>
                        <td><input type="text" class="form-control" id="page_url" placeholder="/about-us" ><td>
                      </tr>
                      <tr>
                        <td><label for="site_tagline">Meta title</label></td>
                        <td><input type="text" class="form-control" id="page_meta_title"></td>
                      </tr>
                      <tr>
                        <td><label for="page_meta_description">Meta description</label></td>
                        <td><textarea id='page_meta_description' class="form-control" rows="3"></textarea></td>
                      </tr>
                      <tr>
                        <td><label for="page_meta_keywords">Meta Keywords</label></td>
                        <td><textarea  class="form-control" id="page_meta_keywords" rows="3"></textarea></td>
                      </tr>
                      <tr>
                        <td><label for="page_og_image">OG Image (URL)</label></td>
                        <td><input type="file" id="page_og_image"  class="form-control ">
                          <img id="previewImage" src="" alt="Image Preview"
                          style="max-width: 200px; max-height:100px;
                          display:none;">
                        </td>
                      </tr>
                      <tr>
                        <td><label for="page_canonical_url">Canonical URL</label></td>
                        <td><input type="text"  id="page_canonical_url" class="form-control" placeholder="https://example.com/about-us" ></td>
                      </tr>
                      <tr>
                        <td><label for="page_robots_meta">Robots Meta</label></td>
                        <td>
                          <select id='page_robots_meta' class="form-control">
                            <option value="index, follow">index, follow</option>
                            <option value="noindex, follow">noindex, follow</option>
                            <option value="index, nofollow">index, nofollow</option>
                            <option value="noindex, nofollow">noindex, nofollow</option>
                          </select>
                        </td>
                      </tr>
                    </table>
                      <div class="alartdiv"  id='pagefaildalert'>
                      </div>
                    <button onclick="pageseoinsert();" id='pageSEOInsertButton' type="submit">Save SEO Settings</button>
              
              
            </div>
          </div>
        </div>
        </div>
        
    <script src="https://code.jquery.com/jquery-3.7.1.min.js" integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
    
      
    <script>
      function showalert( alert, color, id ){
        const Inputerror =document.getElementById(id);
        Inputerror.style.display = 'block';
        Inputerror.innerHTML=`
        </style>
          <div id="alert" style='color:${color};'>
            ${alert}
          </div>
        `;
        setTimeout(() => {
          Inputerror.style.display = 'none';
        }, 3000);
      }
    </script>
    <script>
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
  </script>
  </body>
</html>