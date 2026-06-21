import React, { useState } from 'react';

function DeliveryOrderTracker() {
  // State to track order status
  const [orderStatus, setOrderStatus] = useState('pending');
  const [driverLocation, setDriverLocation] = useState('Warehouse');
  const [deliveryAttempts, setDeliveryAttempts] = useState(0);

  const statuses = {
    pending: '⏳ Pending',
    preparing: '🍳 Preparing',
    out_for_delivery: '🚚 Out for Delivery',
    delivered: '✅ Delivered',
    failed: '❌ Failed'
  };

  const markAsPreparing = () => {
    setOrderStatus('preparing');
  };

  const markAsOutForDelivery = () => {
    setOrderStatus('out_for_delivery');
    setDriverLocation('On the road');
  };

  const markAsDelivered = () => {
    setOrderStatus('delivered');
    setDriverLocation('Customer location');
  };

  const attemptDelivery = () => {
    setDeliveryAttempts(deliveryAttempts + 1);
    if (deliveryAttempts >= 2) {
      setOrderStatus('failed');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Order #12345 - Zestra Delivery</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <strong>Status:</strong> {statuses[orderStatus]}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <strong>Driver Location:</strong> {driverLocation}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <strong>Delivery Attempts:</strong> {deliveryAttempts}/3
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={markAsPreparing}>Mark as Preparing</button>
        <button onClick={markAsOutForDelivery}>Mark as Out for Delivery</button>
        <button onClick={markAsDelivered}>Mark as Delivered</button>
        <button onClick={attemptDelivery}>Attempt Delivery</button>
      </div>
    </div>
  );
}

export default DeliveryOrderTracker;