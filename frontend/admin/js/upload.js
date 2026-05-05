document.getElementById('imageInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show local preview
    const reader = new FileReader();
    reader.onload = (e) => {
        const preview = document.getElementById('imagePreview');
        preview.src = e.target.result;
        preview.style.display = 'block';
        document.querySelector('.image-upload-wrapper i').style.display = 'none';
        document.querySelector('.image-upload-wrapper p').style.display = 'none';
        document.querySelector('.image-upload-wrapper small').style.display = 'none';
    };
    reader.readAsDataURL(file);

    // Upload to server
    const formData = new FormData();
    formData.append('image', file);

    try {
        const token = localStorage.getItem('ff_admin_token');
        const response = await fetch('http://localhost:5000/api/upload', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        const data = await response.json();
        if (data.success) {
            document.getElementById('imageUrl').value = data.image;
        } else {
            alert(data.message || 'Upload failed');
        }
    } catch (error) {
        console.error('Error uploading image:', error);
        alert('Error uploading image');
    }
});
