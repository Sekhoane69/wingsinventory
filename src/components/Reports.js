import React from 'react';

function Reports({ sales, products }) {
  // Ensure sales and products are defined and are arrays
  const safeSales = sales || [];
  const safeProducts = products || [];

  // Function to get the sales report
  const getSalesReport = () => {
    if (!safeProducts || !safeSales) return []; // Guard clause if data is not available

    const report = safeProducts.map((product) => {
      // Filter sales for the current product
      const productSales = safeSales.filter((sale) => sale.productName === product.name);

      // Calculate the total quantity sold and total revenue
      const totalQuantitySold = productSales.reduce((sum, sale) => sum + sale.quantitySold, 0);
      const totalRevenue = productSales.reduce((sum, sale) => sum + sale.totalPrice, 0);

      return {
        productName: product.name,
        totalQuantitySold,
        totalRevenue,
      };
    });

    return report;
  };

  const reportData = getSalesReport();

  return (
    <div>
      <h2>Sales Report</h2>
      
      {/* Sales Report Table */}
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Total Quantity Sold</th>
            <th>Total Revenue</th>
          </tr>
        </thead>
        <tbody>
          {reportData.map((data, index) => (
            <tr key={index}>
              <td>{data.productName}</td>
              <td>{data.totalQuantitySold}</td>
              <td>${data.totalRevenue.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reports;
