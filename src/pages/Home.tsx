import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Package, Shield, TrendingUp } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { productService } from '../services/product.service';
import type { Product } from '../types';

export const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const response = await productService.getAllProducts({ limit: 6 });
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Myntra Store</h1>
            <p className="hero-subtitle">
              Discover the latest fashion trends and shop your favorite brands
            </p>
            <Link to="/products" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <ShoppingBag className="feature-icon" />
              <h3>Wide Selection</h3>
              <p>Browse thousands of products across multiple categories</p>
            </div>
            <div className="feature-card">
              <Package className="feature-icon" />
              <h3>Fast Delivery</h3>
              <p>Quick and reliable shipping to your doorstep</p>
            </div>
            <div className="feature-card">
              <Shield className="feature-icon" />
              <h3>Secure Payments</h3>
              <p>Your transactions are safe and encrypted</p>
            </div>
            <div className="feature-card">
              <TrendingUp className="feature-icon" />
              <h3>Best Prices</h3>
              <p>Competitive prices and great deals</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <Link to="/products" className="view-all">View All</Link>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
