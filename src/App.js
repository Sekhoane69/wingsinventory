import React, { useState, useEffect } from 'react';
import Front from './components/Front';
import Stock from './components/Stock';
import ProductManage from './components/Productmanage';
import Reports from './components/Reports';
import Customers from './components/Customers';
import Sales from './components/Sales';
import Footer from './components/Footer';
import './App.css';

function App() {
  const loadProducts = () => {
    const savedProducts = localStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : [];
  };

  const loadSales = () => {
    const savedSales = localStorage.getItem('sales');
    return savedSales ? JSON.parse(savedSales) : [];
  };

  const loadCustomers = () => {
    const savedCustomers = localStorage.getItem('customers');
    return savedCustomers ? JSON.parse(savedCustomers) : [];
  };

  const [products, setProducts] = useState(loadProducts);
  const [sales, setSales] = useState(loadSales);
  const [customers, setCustomers] = useState(loadCustomers);

  // Save products, sales, and customers to localStorage
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('customers', JSON.stringify(customers));
  }, [customers]);

  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Front />;
      case 'sales':
        return <Sales products={products} setProducts={setProducts} sales={sales} setSales={setSales} />;
      case 'products':
        return <ProductManage products={products} setProducts={setProducts} />;
      case 'stock':
        return <Stock products={products} setProducts={setProducts} />;
      case 'reporting':
        return <Reports sales={sales} products={products} />;
      case 'customer':
        return <Customers customers={customers} setCustomers={setCustomers} />;
      default:
        return <Front />;
    }
  };

  return (
    <div>
      <h1> WINGS CAFE INVENTORY </h1>

      <nav>
        <button onClick={() => setCurrentView('dashboard')}>Dashboard</button>
        <button onClick={() => setCurrentView('sales')}>Sales</button>
        <button onClick={() => setCurrentView('products')}>Products</button>
        <button onClick={() => setCurrentView('stock')}>Stock</button>
        <button onClick={() => setCurrentView('customer')}>Customer</button>
        <button onClick={() => setCurrentView('reporting')}>Reports</button>
      </nav>

      {renderView()}

      <Footer />
    </div>
  );
}

export default App;
