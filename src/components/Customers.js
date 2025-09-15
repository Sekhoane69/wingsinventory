import React, { useState } from 'react';

function Customers({ customers, setCustomers }) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');

  // Adding a new customer
  const addCustomer = () => {
    if (!customerName || !customerEmail) {
      alert('Please enter both name and email');
      return;
    }

    // Ensure customers is initialized properly as an empty array if undefined
    const currentCustomers = customers || []; // Fallback to empty array if customers is undefined

    const newCustomer = {
      id: currentCustomers.length + 1, // Use length to create a new id
      name: customerName,
      email: customerEmail,
    };

    const updatedCustomers = [...currentCustomers, newCustomer];
    setCustomers(updatedCustomers);
    localStorage.setItem('customers', JSON.stringify(updatedCustomers));

    // Reset form
    setCustomerName('');
    setCustomerEmail('');
  };

    // Deleting a customer
  const deleteCustomer = (id) => {
    const updatedCustomers = customers.filter((customer) => customer.id !== id);
    setCustomers(updatedCustomers);
    localStorage.setItem('customers', JSON.stringify(updatedCustomers));
  };

  return (
    <div>
      <h2>Customer List</h2>

      {/* Add New Customer Form */}
      <div>
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Customer Email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
        />
        <button onClick={addCustomer}>Add Customer</button>
      </div>

    {/* Displaying Customer List */}
      <div>
        {customers && customers.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>
                    <button onClick={() => deleteCustomer(customer.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No customers found.</p>
        )}
      </div>
    </div>
  );
}

export default Customers;
