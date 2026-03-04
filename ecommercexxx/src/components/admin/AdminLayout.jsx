import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
  const { signOut } = useAuth();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold font-inter text-black">Store Admin</h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 font-poppins text-[16px]">
          <NavLink 
            to="/admin/dashboard" 
            className={({isActive}) => `block p-3 rounded ${isActive ? 'bg-[#DB4444] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Dashboard
          </NavLink>
          <NavLink 
            to="/admin/products" 
            className={({isActive}) => `block p-3 rounded ${isActive ? 'bg-[#DB4444] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Products
          </NavLink>
          <NavLink 
            to="/admin/settings" 
            className={({isActive}) => `block p-3 rounded ${isActive ? 'bg-[#DB4444] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Store Settings
          </NavLink>
        </nav>

        <div className="p-4 border-t">
          <button 
            onClick={signOut}
            className="w-full text-left p-3 text-red-600 hover:bg-red-50 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm p-4">
          <div className="flex justify-end">
            <span className="text-sm text-gray-500 font-poppins">Admin Panel</span>
          </div>
        </header>

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
