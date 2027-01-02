// ==========================================
// Submit Policy Form
// Insert / Update
// ==========================================

document.getElementById('policyForm').addEventListener('submit', async function (e) {

    e.preventDefault();

    const form = this;
    const button = document.getElementById('savePolicyBtn');
    const imageInput = document.getElementById('policy_image');

    // Prevent duplicate submissions
    if (button.disabled) return;

    button.disabled = true;
    button.innerHTML = `
        <span class="spinner-border spinner-border-sm"></span>
        Saving...
    `;

    try {

        const formData = new FormData(form);

        // Use common.js image compression function
        if (imageInput.files.length > 0) {

            const compressedBlob = await compressWithCanvas(
                imageInput.files[0]
            );

            if (!compressedBlob) {
                throw new Error('Image compression failed.');
            }

            // Replace original image with compressed image
            formData.set(
                'image',
                compressedBlob,
                'policy-image.jpg'
            );

        }

        // Submit using common.js AJAX helper
        sendDataAjax(
            policyRoutes.store,
            formData,
            'POST',
            'policySaveSuccess',
            'policySaveError',
            'savePolicyBtn',
            'Save Policy',
            'Nan'
        );

    } catch (error) {

        button.disabled = false;
        button.innerHTML = 'Save Policy';

        showalert(
            error.message,
            '#ffffff',
            'showalert'
        );

    }

});