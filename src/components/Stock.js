import React from 'react';

function Stock({ products, setProducts }) {
  const updateStock = (id, change) => {
    const updatedProducts = products.map(p => {
      if (p.id === id) {
        const newQty = p.quantity + change;
        return { ...p, quantity: newQty < 0 ? 0 : newQty };
      }
      return p;
    });

    // Update the products state and save it to localStorage
    setProducts(updatedProducts);
  };

  return (
    <div>
      <h2>Stock Management</h2>
      {products.map((p) => (
        <div key={p.id}>
          <strong>{p.name}</strong> - Quantity: {p.quantity}
          <button onClick={() => updateStock(p.id, 1)}>+1</button>
          <button onClick={() => updateStock(p.id, -1)}>-1</button>
        </div>
      ))}
    </div>
  );
}

export default Stock;
