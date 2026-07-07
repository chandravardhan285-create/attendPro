import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex flex-wrap justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="/logo.png"
            alt="AttendPro Logo"
            className="w-8 h-8 object-contain rounded-md shadow-sm border border-gray-100 bg-white"
          />
          <span className="text-2xl font-bold text-blue-600">Attend</span>
          <span className="text-2xl font-bold text-gray-700">Pro</span>
        </Link>
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
          {user && (
            <>
              <Link to="/dashboard" className="text-gray-600 hover:text-blue-600">Dashboard</Link>
              {user.role === 'admin' && (
                <Link to="/reports" className="text-gray-600 hover:text-blue-600">Reports</Link>
              )}
              <Link to="/profile" className="text-gray-600 hover:text-blue-600">Profile</Link>
            </>
          )}
          {user ? (
            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
              Logout
            </button>
          ) : (
            <div className="flex items-center space-x-3">
              <Link to="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Login
              </Link>
              <Link to="/register" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;