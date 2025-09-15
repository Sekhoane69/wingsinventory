import React, { useState } from 'react';

function Sales({ products, setProducts, sales, setSales }) {
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantitySold, setQuantitySold] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);

  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value);
    setQuantitySold(quantity);
    if (selectedProductId) {
      const product = products.find((product) => product.id === parseInt(selectedProductId));
      setTotalPrice(product ? product.price * quantity : 0);
    }
  };

  const handleProductChange = (e) => {
    const productId = e.target.value;
    setSelectedProductId(productId);
    const product = products.find((p) => p.id === parseInt(productId));
    if (product) {
      setTotalPrice(product.price * quantitySold);
    }
  };

  const handleSale = () => {
    if (!selectedProductId || quantitySold <= 0) {
      alert('Please select a product and enter a valid quantity.');
      return;
    }

    // Find the selected product
    const updatedProducts = [...products];
    const productIndex = updatedProducts.findIndex(
      (product) => product.id === parseInt(selectedProductId)
    );

    if (productIndex !== -1) {
      const product = updatedProducts[productIndex];

      // Check if enough stock is available
      if (product.quantity < quantitySold) {
        alert('Not enough stock available.');
        return;
      }

      // Update the product quantity
      product.quantity -= quantitySold;

      // Update the products state
      setProducts(updatedProducts);

      // Add sale to sales log
      const newSale = {
        productName: product.name,
        quantitySold: quantitySold,
        totalPrice: totalPrice,
        date: new Date().toLocaleString(),
      };

      // Update the sales log state
      const updatedSales = [...sales, newSale];
      setSales(updatedSales);
      localStorage.setItem('sales', JSON.stringify(updatedSales)); // Persist sales in localStorage
    }
  };

  const deleteSale = (index) => {
    const updatedSales = sales.filter((_, saleIndex) => saleIndex !== index);
    setSales(updatedSales);
    localStorage.setItem('sales', JSON.stringify(updatedSales)); // Update sales in localStorage
  };

  return (
    <div>
      <h2>Sales Module</h2>

      <div>
        <label>Product: </label>
        <select value={selectedProductId} onChange={handleProductChange}>
          <option value="">Select Product</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name} - ${product.price}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Quantity: </label>
        <input
          type="number"
          min="1"
          value={quantitySold}
          onChange={handleQuantityChange}
        />
      </div>

      <div>
        <strong>Total Price: </strong>${totalPrice}
      </div>

      <button onClick={handleSale}>Complete Sale</button>

      <h3>Sales Log</h3>
      {/* Sales Log Table */}
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity Sold</th>
            <th>Total Price</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale, index) => (
            <tr key={index}>
              <td>{sale.productName}</td>
              <td>{sale.quantitySold}</td>
              <td>${sale.totalPrice}</td>
              <td>{sale.date}</td>
              <td>
                {/* Delete button for each sale */}
                <button onClick={() => deleteSale(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Sales;
