      document.getElementById('Web_Logo').addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const previewImage = document.getElementById('logoPreview');
                previewImage.src = e.target.result;
                previewImage.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
      });
    
    //insert logo 
    
      async function insertWebLogo(){
        let formData = new FormData();
        formData.append('webName', $('#webName').val());
        if( $('#Web_Logo')[0].files[0] ){
          
         
          let WebLogoFile =  $('#Web_Logo')[0].files[0];
          const compressedLogo = await compressForPng(WebLogoFile);

 
          formData.append('Web_Logo', compressedLogo, WebLogoFile.name);


          console.log(compressedLogo, WebLogoFile.name);


        
        
        }

         
        sendDataAjax('/admin/insertWebLogo',formData,'post','fetchWebLogo','Nan','insertWebLogobutton','Insert logo','InsertLogo');
      }
        
      function fetchWebLogo(){
        fetchDataAjax('/admin/fetchweblogo','post','WebLogoData','Nan');
      }
      
      fetchWebLogo();
      
      function WebLogoData( response ){
        const webName =document.getElementById("webName");
        const logoPreview =document.getElementById("logoPreview");
        const WebNameshow =document.getElementById("WebNameshow");
        const WebLogoshow  = document.getElementById('WebLogoshow');
        
        webName.value             = `${response.name}`;
        logoPreview.src           = `/storage/${response.logo}`;
        WebNameshow.innerHTML     = `${response.name}`;
        WebLogoshow.src           = `/storage/${response.logo}`;
      }
    
      compressForPng = function(file) {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = URL.createObjectURL(file);
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 1024;
                let width = img.width;
                let height = img.height;
    
                if (width > MAX_WIDTH) {
                    height *= MAX_WIDTH / width;
                    width = MAX_WIDTH;
                }
    
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
    
                // PNG হলে PNG ই রাখো, JPG হলে JPG বানাও
                if (file.type === 'image/png') {
                    canvas.toBlob((blob) => {
                        resolve(blob);
                    }, 'image/png'); // PNG এ quality কাজ করে না, শুধু সাইজ ছোট হয়
                } else {
                    canvas.toBlob((blob) => {
                        resolve(blob);
                    }, 'image/jpeg', 0.7);
                }
            };
        });
    }