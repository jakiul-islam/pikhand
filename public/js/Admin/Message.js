        /**
        *Show all users 
        * @param {string} userId - ইউজার আইডি বা guest_uuid
        */
        window.indexAllUser = function (){
          let userList = document.getElementById('userList');
          userList.innerHTML = '';
          
          input = document.getElementById('messagesUserSearch').value;
          let formData = new FormData();
          
          formData.append('Search',input);
      
          
          detailsDataAjax('/admin/message/alluser/index',formData,'POST','indexAllUserData','Nan','Nan','Nan','Nan');
      
        }
        indexAllUser();
        /**
        *Show all users data 
        */
        window.indexAllUserData = function ( response ){
        
          
           let userList = document.getElementById('userList');
           $.each(response.messageAllUser, function(index, messages) {
             let id = messages.user_id !== null ? messages.user_id : messages.guest_uuid;
        
             $('#userList').append(`
              <div class="user"  onclick="openChat( '${id}' )">
                <div class="avatar" id='profile_id_${messages.id}'>
        
                </div>
                <div class="user-info">
                    <div class="user-id">
                        ${messages.user_id   !== null  ?  messages.user.name : messages.guest_id }
                    </div>
        
                    <div class="last-message">
                         ${messages.Message == null ? messages.admin_note : messages.Message}
                    </div>
                </div>
              </div>
            `);
        
        
        
                if(messages.user_id !== null){
                  $.each(response.user_profile, function(index, user_profiles) {
                    if(messages.user_id == user_profiles.user_id){
        
                       let avatar = document.getElementById(`profile_id_${messages.id}`);
        
                        avatar.innerHTML = `<img src='/storage/${user_profiles.profile_picture}' class='avatar' height='100'>`;
                      
        
                      
        
                    }
                  })
                }
        
             
        
             
          })
        }
        /**
        *Show user chat
        * @param {string} userId - ইউজার আইডি বা guest_uuid
        */
        function openChat(userId) {
          
        
          let messages = document.getElementById('messages');
            messages.innerHTML = "";
           let formData = new FormData();
              formData.append('userId',userId);
              detailsDataAjax('/admin/index/user/message',formData,'POST','openCahtData','Nan','Nan','Nan','Nan');
         }
        /**
        *Show user chat data
        */
        window.openCahtData = function( response ){
          // Header change
          //document.getElementById('chatUserId').innerText =  `${ response.user !== null ? response.user.name : response[0].guest_id }`;
          // Pure JavaScript

         

          document.getElementById('chatUserId').innerText = `${response.user !== null ? response.user.name : response.userMessageIndex[0].guest_id}`;
        
          
          document.getElementById('chatAvatar').innerHTML = `<img class='avatar' src="/storage/${response.user !== null  ? response.user.user_profile[0].profile_picture : ''}" height='100'>`;
        
          let hiddenInput = document.getElementById('hiddenInput');
          hiddenInput.value = response.id_or_uuid;
          $.each(response.userMessageIndex, function(index, MessageIndex) {
            // Example conversation
            $("#messages").append(`
                <div class="message ${MessageIndex.Message == null ? 'sent' : 'received'} ">
                    ${MessageIndex.Message == null ? MessageIndex.admin_note : MessageIndex.Message}
                </div>
            `);
            
            if(MessageIndex.attachments !== null ){
               $.each(MessageIndex.attachments, function(index, attachmentindex) {
                  $("#messages").append(`
                      <div class="message ${MessageIndex.Message == null ? 'sent' : 'received'} ">
                        <img src="/storage/${ attachmentindex.Attachment}" height="100">
                      </div>
                  `);
               })
            }


            

           })
            // Active user
            document.querySelectorAll('.user').forEach(user => {
                user.classList.remove('active');
            });
        
            let user = document.querySelectorAll('.user');
        
          
            //  if (user) {
           //       user.classList.add('active');
           //   }
        
            // Mobile chat
            document.getElementById('messenger')
                ?.classList.add('chat-open');
        
             scrollToBottom();
          
        }
        /**
        *Go back to users list for mobile 
        */
        function backToUsers() {
             indexAllUser();
        
          document
              .getElementById('messenger')
              .classList.remove('chat-open');
        
        
         }
        /**
        * Send message to selected user
        */
        window.sendMessage = async function() {
          
          const input = document.getElementById('messageInput');
          const AttachmentFile = document.getElementById('AttachmentFile');
          let AttachmentPreview = document.getElementById('AttachmentPreview');
          
          const message = input.value.trim();
          if (message === '') {
              return;
          }
        
          let hiddenInput = document.getElementById('hiddenInput');
        
          let formData = new FormData();
            formData.append('message',message);
            formData.append('userId',hiddenInput.value);
            if(AttachmentFile.value !== null){
               for (let i = 0; i < AttachmentFile.files.length; i++) {
        
                let imgfile =  AttachmentFile.files[i];
                const compressedBlobAll = await compressWithCanvas(imgfile);
        
                formData.append('Attachmentimg[]',compressedBlobAll , imgfile.name);
          
              }
            }

          detailsDataAjax('/admin/message/create',formData,'POST','indexAllUser','Nan','Nan','Nan','Nan');

          
          AttachmentPreview.style.setProperty('display', 'none', 'important');
          const messageBox =  document.getElementById('messages');
        
          const div = document.createElement('div');
        
          div.className = 'message sent';
          div.innerText = message;
          
          messageBox.appendChild(div);
          input.value = '';
          messageBox.scrollTop =
              messageBox.scrollHeight;
          
           if (AttachmentFile.files.length > 0) {
            Array.from(AttachmentFile.files).forEach((file, index) => {
              const reader = new FileReader();
              reader.onload = function(e) {
                // 1. একটা wrapper div বানালাম
                const wrapper = document.createElement('div');
                wrapper.className = 'preview-item';
        
                // 2. img বানালাম
                const img = document.createElement('img');
                img.src = e.target.result;
        
                wrapper.appendChild(img);
              
                div.appendChild(wrapper);
              };
              reader.readAsDataURL(file);
            });
          }

        }
        /**
        *Preview selected attachment files
        * Remove selected attachment file on cross button click
        */
        $(document).on("change", "#AttachmentFile", function (event) {
          const input = event.target;
          const files = Array.from(input.files);
          let AttachmentPreview = document.getElementById('AttachmentPreview');
          AttachmentPreview.innerHTML = "";
          AttachmentPreview.style.setProperty('display', 'flex', 'important');
         
          if (files.length > 0) {
            files.forEach((file, index) => {
              const reader = new FileReader();
              reader.onload = function(e) {
                // 1. একটা wrapper div বানালাম
                const wrapper = document.createElement('div');
                wrapper.className = 'preview-item';
        
                // 2. img বানালাম
                const img = document.createElement('img');
                img.src = e.target.result;
        
                // 3. ক্রস বাটন বানালাম
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'remove-btn';
                btn.innerHTML = '✕';
                btn.setAttribute('data-index', index);
        
                // 4. বাটনে ক্লিক করলে কি হবে
                btn.onclick = function() {
                  // a. প্রিভিউ থেকে ডিলিট
                  wrapper.remove();
        
                  // b. input থেকে ফাইলটা ডিলিট - DataTransfer দিয়ে
                  const dt = new DataTransfer();
                  const remainingFiles = Array.from(input.files);
                  remainingFiles.forEach((f, i) => {
                      if (i !== index) {
                          dt.items.add(f);
                      }
                  });
                  input.files = dt.files;
       
                  if (AttachmentPreview.querySelectorAll('.preview-item').length === 0) {
                    AttachmentPreview.style.setProperty('display', 'none', 'important');
                  }
                };
    
                wrapper.appendChild(img);
                wrapper.appendChild(btn);
                AttachmentPreview.appendChild(wrapper);
              };
              reader.readAsDataURL(file);
            });
          }
        });
        /**
        * Send message when Enter key is pressed
        */
        document
          .getElementById('messageInput')
          .addEventListener('keydown', function(e) {
        
              if (e.key === 'Enter') {
                  sendMessage();
              }
        
          }); 
        /**
        * Scroll chat to bottom
        */
        window.scrollToBottom =  function() {   
            const chat = document.querySelector('#messages');
            chat.scrollTop = chat.scrollHeight;
          }