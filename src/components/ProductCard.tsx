import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-image">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} />
        ) : (
          <div className="placeholder-image">
            <span>No Image</span>
          </div>
        )}
        {product.stock < 10 && product.stock > 0 && (
          <span className="badge badge-warning">Only {product.stock} left</span>
        )}
        {product.stock === 0 && (
          <span className="badge badge-danger">Out of Stock</span>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-brand">{product.brand || 'Generic'}</p>
        <p className="product-category">{product.category}</p>
        
        <div className="product-footer">
          <span className="product-price">₹{Number(product.price).toFixed(2)}</span>
          {isAuthenticated && product.stock > 0 && (
            <button
              onClick={handleAddToCart}
              className="btn btn-sm btn-primary"
            >
              <ShoppingCart size={16} />
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};
