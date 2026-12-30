    window.showalert = function( alert1, color, id ){

        const Inputerror =document.getElementById(id);
        Inputerror.style = `
          position: fixed;
          bottom: 70px;
          z-index: 1300;
          background-color: rgba(0, 0, 0, 0.6);
          left:50%;
          transform: translateX(-50%);
          border-radius: 30px;
          display: block;
          padding-bottom: -10px;
          color:#ffffff;
        `;
        Inputerror.innerHTML=`
          <style>
            .alert_span{
              margin:10px;
            }
          </style>
          <p class='alert_span'>
            ${alert1}
          </p>
        `;

        setTimeout(() => {
          Inputerror.style.display = 'none';
        }, 3000);
      }

    // All fetch data
    window.fetchDataAjax = function( url, type , SuccessCollBack , ErrorCollBack ){

      $.ajax({
        url : url,
        type :type,
        processData: false,
        contentType: false,
        headers: {
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
        },
        success:function(response){
          if( SuccessCollBack !== 'Nan'){
            window[SuccessCollBack]( response );
          }
        },
        error:function(xhr,status,error){
          if( ErrorCollBack !== 'Nan'){
            window[ErrorCollBack]( xhr,status,error );
          }
          console.log(xhr.responseText);
        }
      });
    }
    //insert common function
    window.sendDataAjax = function( url,formData, type , SuccessCollBack , ErrorCollBack,  buttonId , buttonName , models){
      const pageNameButton =document.getElementById(buttonId);
      if(buttonId !== 'Nan'){
        pageNameButton.innerHTML = `
          <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <span role="status">Loading...</span>
        `;
        pageNameButton.disabled = true;
      }

      $.ajax({
        url : url,
        type :type,
        processData: false,
        contentType: false,
        data: formData,
        headers: {
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
        },
        success:function(response){
          showalert( response.message,'#ffffff','showalert');
          if(SuccessCollBack !== 'Nan'){
            window[SuccessCollBack]( response );
          }
          if(models !== 'Nan'){
            var modal = bootstrap.Modal.getInstance($('#'+models)[0]);
            modal.hide();
          }
          if(buttonId !== 'Nan'){
            pageNameButton.innerHTML = buttonName;
            pageNameButton.disabled = false;
          }
        },
        error:function(xhr,status,error){
          if(ErrorCollBack !== 'Nan'){
            window[ErrorCollBack]( response );
          }
          if(buttonId !== 'Nan'){
            pageNameButton.innerHTML = buttonName;
            pageNameButton.disabled = false;
          }
          const response = JSON.parse(xhr.responseText);
          console.log(xhr.responseText);
          showalert( response.errors,'#ffffff','showalert');
        }
      });
    }
    //common deteils show function
    window.detailsDataAjax = function( url,formData, type , SuccessCollBack , ErrorCollBack,  buttonId , buttonName , models){
      if(buttonId !== 'Nan'){
        const pageNameButton =document.getElementById(buttonId);
        pageNameButton.innerHTML = `
          <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
          <span role="status">Loading...</span>
        `;
        pageNameButton.disabled = true;
      }

      $.ajax({
        url : url,
        type :type,
        processData: false,
        contentType: false,
        data: formData,
        headers: {
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
        },
        success:function(response){
          if(SuccessCollBack !== 'Nan'){
            window[SuccessCollBack]( response );
          }
          if(models !== 'Nan'){
            var modal = bootstrap.Modal.getInstance($('#'+models)[0]);
            modal.hide();
          }
          if(buttonId !== 'Nan'){
            pageNameButton.innerHTML = buttonName;
            pageNameButton.disabled = false;
          }
        },
        error:function(xhr,status,error){
          if(ErrorCollBack !== 'Nan'){
            window[ErrorCollBack]( response );
          }
          if(buttonId !== 'Nan'){
            pageNameButton.innerHTML = buttonName;
            pageNameButton.disabled = false;
          }
          const response = JSON.parse(xhr.responseText);
          console.log(xhr.responseText);
          showalert( response.errors,'#ffffff','showalert');
        }
      });
    }


    window.timeFormet = function( diff ){
      //var diff = new Date().getTime() - new Date(FetchAdminRow.last_seen).getTime();
      var seconds = Math.floor(diff / 1000);
      var minutes = Math.floor(seconds / 60);
      var hours = Math.floor(minutes / 60);
      var days = Math.floor(hours / 24);

      var timeString = "";
      if (days > 0) {
          timeString += days + " day ";
      }
      if (hours % 24 > 0) {
          timeString += (hours % 24) + " hour ";
      }
      if (minutes % 60 > 0) {
          timeString += (minutes % 60) + " minutes ";
      }
      if (seconds % 60 > 0) {
        //  timeString += (seconds % 60) + " seconds ";
      }

      return timeString.trim();
    }

    // এডমিনের স্ট্যাটাস আপডেট করার জন্য জাভাস্ক্রিপ্ট ফাংশন
    setInterval(function() {
      let formData = new FormData();
      formData.append('pagenName', 'jssjsh');

      detailsDataAjax("/admin/update-last-seen-logout",formData,"POST",'Nan','Nan','Nan','save','Nan');
    }, 300000);

    window.activeTimeUpdate = function(){
      let formData = new FormData();
      formData.append('pagenName', 'jssjsh');
      detailsDataAjax("/admin/update-last-seen-logout",formData,"POST",'Nan','Nan','Nan','save','Nan');
    }

    activeTimeUpdate();



     window.downloadPDF = function(pdfDevId , order_id , user_email , forUse){
        let element = document.getElementById(pdfDevId);

        let opt = {
            margin:       0.5,
            filename:     `${forUse}-${order_id}-${user_email}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save();


        showalert('Order pdf download successfull','#ffffff','showalert');
    }







//fronten img compress
window.compressWithCanvas = function(file) {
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

            // 0.7 মানে 70% quality তে jpg বানাবে
            canvas.toBlob((blob) => {
                resolve(blob);
            }, 'image/jpeg', 0.7);
        }
    });
}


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

