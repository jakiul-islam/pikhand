    <meta name="csrf-token" content="{{ csrf_token() }}">

<script src="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/intlTelInput.min.js"></script>

      







<button type="button"
        onclick="enablePushNotification()"
        class="btn btn-primary">
    🔔 Enable Notifications
</button>

    <script src="https://code.jquery.com/jquery-3.7.1.min.js" integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>

    <script src="{{ asset('public/js/Frontend/common/common.js') }}"></script>


<script src="https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"></script>

<script>
const firebaseConfig = {
    apiKey: "AIzaSyDImPXFphfurv7endIIYF6tVNH8KSd2HXg",
    authDomain: "picklet-d14f0.firebaseapp.com",
    projectId: "picklet-d14f0",
    storageBucket: "picklet-d14f0.firebasestorage.app",
    messagingSenderId: "870826237606",
    appId: "1:870826237606:web:8cf050e339d5aa67541e67"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();


let firebaseSWRegistration = null;



messaging.onMessage(async (payload) => {

    console.log('Foreground message:', payload);

    const title =
        payload.notification?.title || 'Notification';

    const options = {
        body: payload.notification?.body || '',
        icon: 'https://www.pikhand.com/storage/logo/ctBhpQeaOxiBcrDaJDezffPFJtIkF1GYYAxrxOhV.png',
        data: payload.data || {}
    };

    try {

        const registration =
            firebaseSWRegistration ||
            await navigator.serviceWorker.ready;

        await registration.showNotification(
            title,
            options
        );

        console.log('Browser notification shown');

    } catch (error) {

        console.error(
            'Notification display error:',
            error
        );

    }
});







async function enablePushNotification() {
    try {
        const permission = await Notification.requestPermission();

        if (permission !== 'granted') {
            console.log('Notification permission denied');
            return;
        }

        console.log('Notification permission granted');

        firebaseSWRegistration =
            await navigator.serviceWorker.register(
                '/public/js/firebase-messaging-sw.js'
            );

        console.log('Service Worker registered');

        const token = await messaging.getToken({
            vapidKey: 'BOb1ADUQgAZZL2DzdCduqdfrlF87-zj_Kl712GFI4T-H1TDgn5VHZ1m-diqKNEU3AXec8-o_Xzh9NYzMDc81yJw',
            serviceWorkerRegistration: firebaseSWRegistration
        });

        if (token) {
            console.log('FCM Token:', token);

            let formData = new FormData();
            formData.append('token', token);

            $.ajax({
                url: '/test-notification',
                type: 'POST',
                processData: false,
                contentType: false,
                data: formData,
                headers: {
                    'X-CSRF-TOKEN':
                        document
                            .querySelector('meta[name="csrf-token"]')
                            .getAttribute('content')
                },
                success: function(response) {
                    console.log('Notification send successful');
                },
                error: function(xhr) {
                    console.log(xhr.responseText);
                }
            });
        }

    } catch (error) {
        console.error('FCM Error:', error);
    }
}












  
/*
messaging.onMessage(async (payload) => {

    console.log('Foreground message:', payload);

    const title =
        payload.notification?.title || 'Notification';

    const options = {
        body: payload.notification?.body || '',
        icon: '/favicon.ico',
        data: payload.data || {}
    };

    try {

        const registration =
            await navigator.serviceWorker.ready;

        await registration.showNotification(
            title,
            options
        );

        console.log('Browser notification shown');

    } catch (error) {

        console.error(
            'Notification display error:',
            error
        );

    }
});

  

async function enablePushNotification() {

    try {

        // Notification permission
        const permission = await Notification.requestPermission();

        if (permission !== 'granted') {
            console.log('Notification permission denied');
            return;
        }

        console.log('Notification permission granted');

        // Service Worker register
        const registration =
            await navigator.serviceWorker.register(
                'public/js/firebase-messaging-sw.js'
            );

        console.log('Service Worker registered');

        // FCM Token
        const token = await messaging.getToken({
            vapidKey: 'BOb1ADUQgAZZL2DzdCduqdfrlF87-zj_Kl712GFI4T-H1TDgn5VHZ1m-diqKNEU3AXec8-o_Xzh9NYzMDc81yJw',
            serviceWorkerRegistration: registration
        });

        if (token) {

            console.log('FCM Token:', token);
          
          let formData = new FormData();
          formData.append('token', token);

  
          $.ajax({
            url :'/test-notification',
            type :'POST',
            processData: false,
            contentType: false,
            data: formData,
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            success:function(response){
              console.log('Notification send successfull');
              
            },
            error:function(xhr,status,error){
       
              const response = JSON.parse(xhr.responseText);
              console.log(xhr.responseText);
     
            }
          });
    

            // আপাতত শুধু token দেখব
        }

    } catch (error) {

        console.error('FCM Error:', error);

    }
}

  */
</script>