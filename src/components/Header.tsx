import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Package, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

export const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>Myntra Store</h1>
          </Link>

          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/products" className="nav-link">Products</Link>
            {isAdmin && (
              <Link to="/admin/products" className="nav-link admin-link">
                Admin Panel
              </Link>
            )}
          </nav>

          <div className="header-actions">
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link to="/admin/products" className="icon-button admin-icon" title="Admin Panel">
                    <Settings size={20} />
                  </Link>
                )}
                
                <Link to="/cart" className="icon-button">
                  <ShoppingCart size={20} />
                  {getTotalItems() > 0 && (
                    <span className="badge">{getTotalItems()}</span>
                  )}
                </Link>
                
                <Link to="/orders" className="icon-button">
                  <Package size={20} />
                </Link>
                
                <Link to="/profile" className="icon-button">
                  <User size={20} />
                </Link>
                
                <button onClick={handleLogout} className="icon-button">
                  <LogOut size={20} />
                </button>
                
                <span className="user-name">
                  {user?.firstName}
                  {isAdmin && <span className="admin-badge">Admin</span>}
                </span>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary">Login</Link>
                <Link to="/register" className="btn btn-primary">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
