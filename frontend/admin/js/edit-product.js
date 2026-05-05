const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

document.addEventListener('DOMContentLoaded', async () => {
    if (productId) {
        document.getElementById('formTitle').textContent = 'Edit Product';
        document.getElementById('formSubtitle').textContent = 'Modify product details and save changes.';
        fetchProductDetails(productId);
    }
});

async function fetchProductDetails(id) {
    try {
        const response = await fetch(`http://localhost:5000/api/products/${id}`);
        const data = await response.json();

        if (data.success) {
            const product = data.product;
            document.getElementById('name').value = product.name;
            document.getElementById('category').value = product.category;
            document.getElementById('price').value = product.price;
            document.getElementById('stock').value = product.stock;
            document.getElementById('description').value = product.description;
            document.getElementById('featured').checked = product.featured;
            document.getElementById('bestSeller').checked = product.bestSeller;
            document.getElementById('newArrival').checked = product.newArrival;
            document.getElementById('imageUrl').value = product.image;

            if (product.image) {
                const preview = document.getElementById('imagePreview');
                preview.src = product.image.startsWith('http') ? product.image : 'http://localhost:5000' + product.image;
                preview.style.display = 'block';
                document.querySelector('.image-upload-wrapper i').style.display = 'none';
                document.querySelector('.image-upload-wrapper p').style.display = 'none';
                document.querySelector('.image-upload-wrapper small').style.display = 'none';
            }
        }
    } catch (error) {
        console.error('Error fetching product details:', error);
    }
}

document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.getElementById('saveBtn');
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Saving...</span>';

    const productData = {
        name: document.getElementById('name').value,
        category: document.getElementById('category').value,
        price: Number(document.getElementById('price').value),
        stock: Number(document.getElementById('stock').value),
        description: document.getElementById('description').value,
        featured: document.getElementById('featured').checked,
        bestSeller: document.getElementById('bestSeller').checked,
        newArrival: document.getElementById('newArrival').checked,
        image: document.getElementById('imageUrl').value
    };

    try {
        const url = productId 
            ? `http://localhost:5000/api/products/${productId}` 
            : 'http://localhost:5000/api/products';
        
        const method = productId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: getAuthHeaders(),
            body: JSON.stringify(productData)
        });

        const data = await response.json();

        if (data.success) {
            alert(productId ? 'Product updated successfully' : 'Product created successfully');
            window.location.href = 'products.html';
        } else {
            alert(data.message || 'Error saving product');
            saveBtn.disabled = false;
            saveBtn.innerHTML = '<i class="fas fa-save"></i> <span>Save Product</span>';
        }
    } catch (error) {
        console.error('Error saving product:', error);
        alert('Error saving product');
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fas fa-save"></i> <span>Save Product</span>';
    }
});
