import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full py-6">
      <div className="max-w-4xl mx-auto px-4">
        <div 
          className="flex justify-between items-center px-6 py-3 bg-white rounded-full border border-gray-200 bg-white/40 backdrop-blur-md"
          style={{
            boxShadow: '0 12px 15px rgba(0, 0, 0, 0.05), 0 7px 7px rgba(0, 0, 0, 0.03)'
          }}
        >
          {/* Left side: Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-xl font-semibold text-gray-800">
                FolioForge
              </span>
            </div>
          </div>

          {/* Right side: Sign In Button */}
          <div>
            <button 
              className="px-5 py-2 text-sm font-medium text-gray-700 rounded-full border border-gray-300 transition-all duration-200 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm"
              style={{
                minWidth: '80px',
                boxShadow: '0 1px 10px rgba(0, 0, 0, 0.05)'
              }}
              onClick={()=>{
                navigate("/login");
              }}
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
