import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Package, ArrowLeft } from 'lucide-react';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { productService } from '../services/product.service';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import type { Product } from '../types';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      loadProduct(id);
    }
  }, [id]);

  const loadProduct = async (productId: string) => {
    setIsLoading(true);
    try {
      const data = await productService.getProductById(productId);
      setProduct(data);
    } catch (error) {
      console.error('Failed to load product:', error);
      setError('Failed to load product details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      navigate('/cart');
    }
  };

  const incrementQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity((q) => q + 1);
    }
  };

  const decrementQuantity = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !product) {
    return (
      <div className="container">
        <div className="error-state">
          <p>{error || 'Product not found'}</p>
          <button onClick={() => navigate('/products')} className="btn btn-primary">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="product-detail-content">
          <div className="product-detail-image">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} />
            ) : (
              <div className="placeholder-image-large">
                <Package size={64} />
                <span>No Image Available</span>
              </div>
            )}
          </div>

          <div className="product-detail-info">
            <h1 className="product-detail-name">{product.name}</h1>
            <p className="product-detail-brand">{product.brand || 'Generic'}</p>
            <p className="product-detail-category">{product.category}</p>

            <div className="product-detail-price">
              <span className="price">₹{Number(product.price).toFixed(2)}</span>
            </div>

            <div className="product-detail-stock">
              {product.stock > 0 ? (
                <span className="in-stock">
                  <Package size={16} />
                  {product.stock < 10 ? `Only ${product.stock} left` : 'In Stock'}
                </span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>

            {product.description && (
              <div className="product-description">
                <h3>Description</h3>
                <p>{product.description}</p>
              </div>
            )}

            {isAuthenticated && product.stock > 0 && (
              <div className="product-actions">
                <div className="quantity-selector">
                  <button
                    onClick={decrementQuantity}
                    className="quantity-btn"
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button
                    onClick={incrementQuantity}
                    className="quantity-btn"
                    disabled={quantity >= product.stock}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button onClick={handleAddToCart} className="btn btn-primary btn-lg">
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
              </div>
            )}

            {!isAuthenticated && (
              <div className="auth-prompt">
                <p>Please login to add items to cart</p>
                <button onClick={() => navigate('/login')} className="btn btn-primary">
                  Login
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
