import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaUser, FaCog, FaBook, FaSignOutAlt, FaBars, FaTimes, FaComment } from 'react-icons/fa';

interface SideNavigationProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const SideNavigation = ({ isOpen, toggleSidebar }: SideNavigationProps) => {
  const navigate = useNavigate();
  
  const handleLogout = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/logout_file', {
        method: 'POST',
        credentials: 'include',
      });
      
      if (response.ok) {
        navigate('/login');
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <>
      {/* Mobile hamburger button */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-indigo text-white"
        onClick={toggleSidebar}
      >
        {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>
      
      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full bg-indigo text-white shadow-lg transition-all duration-300 ease-in-out z-40 
                      ${isOpen ? 'w-64' : 'w-0 lg:w-20'} overflow-hidden`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-5 border-b border-indigo-700">
            <h2 className={`text-2xl font-bold ${!isOpen && 'lg:hidden'}`}>FloatChat</h2>
            <div className={`hidden ${!isOpen && 'lg:block'} text-center`}>
              <span className="text-2xl font-bold">FC</span>
            </div>
          </div>
          
          {/* Navigation Items */}
          <nav className="flex-1 py-4">
            <ul className="space-y-2">
              <li>
                <Link to="/dashboard" className="flex items-center px-4 py-3 hover:bg-indigo-700 transition-colors">
                  <FaHome className="text-xl" />
                  <span className={`ml-3 ${!isOpen && 'lg:hidden'}`}>Dashboard</span>
                </Link>
              </li>
              <li>
                <Link to="/chatbot" className="flex items-center px-4 py-3 hover:bg-indigo-700 transition-colors">
                  <FaComment className="text-xl" />
                  <span className={`ml-3 ${!isOpen && 'lg:hidden'}`}>Chatbot</span>
                </Link>
              </li>
              <li>
                <Link to="/profile" className="flex items-center px-4 py-3 hover:bg-indigo-700 transition-colors">
                  <FaUser className="text-xl" />
                  <span className={`ml-3 ${!isOpen && 'lg:hidden'}`}>Profile</span>
                </Link>
              </li>
              <li>
                <Link to="/settings" className="flex items-center px-4 py-3 hover:bg-indigo-700 transition-colors">
                  <FaCog className="text-xl" />
                  <span className={`ml-3 ${!isOpen && 'lg:hidden'}`}>Settings</span>
                </Link>
              </li>

              <li>
                <Link to="/comics" className="flex items-center px-4 py-3 hover:bg-indigo-700 transition-colors">
                  <FaBook className="text-xl" />
                  <span className={`ml-3 ${!isOpen && 'lg:hidden'}`}>Comics</span>
                </Link>
              </li>
              <li>
                <button 
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-3 hover:bg-indigo-700 transition-colors text-left"
                >
                  <FaSignOutAlt className="text-xl" />
                  <span className={`ml-3 ${!isOpen && 'lg:hidden'}`}>Logout</span>
                </button>
              </li>
            </ul>
          </nav>
          
          {/* Collapse/Expand button (desktop only) */}
          <div className="hidden lg:block p-4 border-t border-indigo-700">
            <button 
              onClick={toggleSidebar}
              className="w-full flex justify-center p-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default SideNavigation;