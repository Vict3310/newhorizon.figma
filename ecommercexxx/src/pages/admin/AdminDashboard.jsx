import React from 'react';

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-inter font-bold mb-6">Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-poppins">
        
        <div className="bg-white p-6 rounded shadow-sm border border-gray-100">
          <h3 className="text-gray-500 mb-2">Total Sales</h3>
          <p className="text-3xl font-medium">$0.00</p>
        </div>
        
        <div className="bg-white p-6 rounded shadow-sm border border-gray-100">
          <h3 className="text-gray-500 mb-2">Total Orders</h3>
          <p className="text-3xl font-medium">0</p>
        </div>

        <div className="bg-white p-6 rounded shadow-sm border border-gray-100">
          <h3 className="text-gray-500 mb-2">Active Products</h3>
          <p className="text-3xl font-medium">0</p>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
