import React, { useState, useEffect } from 'react';

function DeliveryList() {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Simulated API call (replace with real API in production)
  const fetchDeliveries = async () => {
    try {
      setLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data - replace with: const response = await fetch('/api/deliveries');
      const mockData = [
        { id: 1, customer: 'John Doe', status: 'out_for_delivery', address: '123 Main St' },
        { id: 2, customer: 'Jane Smith', status: 'pending', address: '456 Oak Ave' },
        { id: 3, customer: 'Bob Johnson', status: 'delivered', address: '789 Pine Rd' },
      ];
      
      setDeliveries(mockData);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);
    } catch (err) {
      setError('Failed to fetch deliveries');
    } finally {
      setLoading(false);
    }
  };

  // Effect 1: Fetch data when component mounts
  useEffect(() => {
    fetchDeliveries();
  }, []); // Empty dependency array = run once on mount

  // Effect 2: Auto-refresh every 30 seconds (polling for live updates)
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Auto-refreshing delivery data...');
      fetchDeliveries();
    }, 30000); // 30 seconds

    // Cleanup function to clear interval when component unmounts
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div>Loading deliveries...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Active Deliveries</h2>
      <p>Last updated: {lastUpdated}</p>
      
      <button onClick={fetchDeliveries} style={{ marginBottom: '15px' }}>
        Refresh Now
      </button>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {deliveries.map(delivery => (
          <li 
            key={delivery.id} 
            style={{ 
              padding: '10px', 
              marginBottom: '10px', 
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: delivery.status === 'delivered' ? '#d4edda' : '#fff'
            }}
          >
            <strong>Order #{delivery.id}</strong><br />
            Customer: {delivery.customer}<br />
            Address: {delivery.address}<br />
            Status: <span style={{ 
              color: delivery.status === 'delivered' ? 'green' : 'orange' 
            }}>
              {delivery.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DeliveryList;