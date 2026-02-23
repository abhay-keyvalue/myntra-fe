import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, MapPin, CreditCard, Calendar, X } from 'lucide-react';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { orderService } from '../services/order.service';
import type { Order } from '../types';

export const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCancelling, setIsCancelling] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      loadOrder(id);
    }
  }, [id]);

  const loadOrder = async (orderId: string) => {
    setIsLoading(true);
    try {
      const data = await orderService.getOrderById(orderId);
      setOrder(data);
    } catch (error) {
      console.error('Failed to load order:', error);
      setError('Failed to load order details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelOrder = async () => {
    if (!order || !id) return;
    
    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    setIsCancelling(true);
    try {
      await orderService.cancelOrder(id);
      loadOrder(id);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to cancel order');
    } finally {
      setIsCancelling(false);
    }
  };

  const getStatusClass = (status: string) => {
    const statusMap: Record<string, string> = {
      PENDING: 'status-pending',
      CONFIRMED: 'status-confirmed',
      PROCESSING: 'status-processing',
      SHIPPED: 'status-shipped',
      DELIVERED: 'status-delivered',
      CANCELLED: 'status-cancelled',
    };
    return statusMap[status] || 'status-default';
  };

  const canCancelOrder = (status: string) => {
    return status !== 'DELIVERED' && status !== 'CANCELLED';
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !order) {
    return (
      <div className="container">
        <div className="error-state">
          <p>{error || 'Order not found'}</p>
          <button onClick={() => navigate('/orders')} className="btn btn-primary">
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-detail-page">
      <div className="container">
        <button onClick={() => navigate('/orders')} className="back-button">
          <ArrowLeft size={20} />
          Back to Orders
        </button>

        <div className="order-detail-header">
          <div>
            <h1>Order Details</h1>
            <p className="order-number">{order.orderNumber}</p>
          </div>
          <span className={`status-badge ${getStatusClass(order.status)}`}>
            {order.status}
          </span>
        </div>

        <div className="order-detail-content">
          <div className="order-info-section">
            <div className="info-card">
              <div className="info-header">
                <Calendar size={20} />
                <h3>Order Information</h3>
              </div>
              <div className="info-content">
                <div className="info-row">
                  <span>Order Date:</span>
                  <span>
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="info-row">
                  <span>Payment Status:</span>
                  <span className={`status-badge ${order.paymentStatus.toLowerCase()}`}>
                    {order.paymentStatus}
                  </span>
                </div>
                <div className="info-row">
                  <span>Total Amount:</span>
                  <span className="amount">₹{Number(order.totalAmount).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {order.shippingAddress && (
              <div className="info-card">
                <div className="info-header">
                  <MapPin size={20} />
                  <h3>Shipping Address</h3>
                </div>
                <div className="info-content">
                  <p>{order.shippingAddress}</p>
                </div>
              </div>
            )}

            {order.paymentMethod && (
              <div className="info-card">
                <div className="info-header">
                  <CreditCard size={20} />
                  <h3>Payment Method</h3>
                </div>
                <div className="info-content">
                  <p>{order.paymentMethod}</p>
                </div>
              </div>
            )}

            {canCancelOrder(order.status) && (
              <button
                onClick={handleCancelOrder}
                disabled={isCancelling}
                className="btn btn-danger btn-block"
              >
                <X size={20} />
                {isCancelling ? 'Cancelling...' : 'Cancel Order'}
              </button>
            )}
          </div>

          <div className="order-items-section">
            <h2>Order Items</h2>
            <div className="order-items-list">
              {order.orderItems?.map((item) => (
                <div key={item.id} className="order-item">
                  <div className="order-item-image">
                    {item.product?.imageUrl ? (
                      <img src={item.product.imageUrl} alt={item.product.name} />
                    ) : (
                      <div className="placeholder-image">
                        <Package size={24} />
                      </div>
                    )}
                  </div>
                  
                  <div className="order-item-info">
                    <h4>{item.product?.name || 'Product'}</h4>
                    <p className="item-brand">{item.product?.brand || 'Generic'}</p>
                    <p className="item-quantity">Quantity: {item.quantity}</p>
                  </div>
                  
                  <div className="order-item-pricing">
                    <p className="item-price">₹{Number(item.price).toFixed(2)} each</p>
                    <p className="item-subtotal">₹{Number(item.subtotal).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
