
window.guestUserCreate = async function () {

    // Login করা থাকলে Guest তৈরি হবে না
    if (window.isUserLoggedIn === true) {
        localStorage.removeItem('guest_uuid');
        localStorage.removeItem('guest_session_id');
        return;
    }

    // আগে থেকেই Guest UUID থাকলে নতুন Request যাবে না
    const guestUuid = localStorage.getItem('guest_uuid');

    if (guestUuid) {
        console.log('Existing Guest User:', guestUuid);
        return;
    }

    // একই সময়ে একাধিকবার Request আটকানো
    if (window.guestCreating) return;

    window.guestCreating = true;

    try {

        const response = await fetch('/guest/user/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': document.querySelector(
                    'meta[name="csrf-token"]'
                ).content
            },
            body: JSON.stringify({})
        });

        const result = await response.json();

        if (response.ok && result.status) {

            // LocalStorage-এ Guest তথ্য সংরক্ষণ
            localStorage.setItem(
                'guest_uuid',
                result.guest.guest_uuid
            );

            localStorage.setItem(
                'guest_session_id',
                result.guest.session_id
            );

            console.log('Guest User Created:', result.guest);

        } else {
            console.error('Guest Creation Failed:', result.message);
        }

    } catch (error) {

        console.error('Guest User Error:', error);

    } finally {
        window.guestCreating = false;
    }
};

// Function Call
guestUserCreate();
