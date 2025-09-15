import React, { useState } from 'react';

function ProductManagement({ products, setProducts }) {
  const [form, setForm] = useState({
    id: null,
    name: '',
    description: '',
    category: '',
    price: '',
    quantity: ''
  });

  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new product
  const addProduct = () => {
    if (!form.name || !form.price || !form.quantity) {
      alert('Please fill all fields!');
      return;
    }

    const newProduct = {
      id: products.length + 1,
      name: form.name,
      description: form.description,
      category: form.category,
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity)
    };

    setProducts((products)=>[...products, newProduct]);
    setForm({ id: null, name: '', description: '', category: '', price: '', quantity: '' });
  };

  // Delete product
  const deleteProduct = (id) => {
    const updatedProducts = products.filter(p => p.id !== id);
    setProducts(updatedProducts);
  };

  // Edit product (populate form with product details)
  const editProduct = (product) => {
    setForm({ ...product });
  };

  return (
    <div>
      <h2>Product Management</h2>
      <form>
        <input 
          name="name" 
          placeholder="Name" 
          value={form.name} 
          onChange={handleChange} 
        />
        <input 
          name="description" 
          placeholder="Description" 
          value={form.description} 
          onChange={handleChange} 
        />
        <input 
          name="category" 
          placeholder="Category" 
          value={form.category} 
          onChange={handleChange} 
        />
        <input 
          name="price" 
          type="number" 
          placeholder="Price" 
          value={form.price} 
          onChange={handleChange} 
        />
        <input 
          name="quantity" 
          type="number" 
          placeholder="Quantity" 
          value={form.quantity} 
          onChange={handleChange} 
        />
        <button type="button" onClick={addProduct}>
          {form.id ? 'Update Product' : 'Add Product'}
        </button>
      </form>

      <h3>Products</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>${p.price}</td>
              <td>{p.quantity}</td>
              <td>
                <button onClick={() => editProduct(p)}>Edit</button>
                <button onClick={() => deleteProduct(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductManagement;
