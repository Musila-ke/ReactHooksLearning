import React from 'react';
import OrderStatusCard from './exemples/OrderStatusCard';
import DeliveryList from './exemples/DeliveryList';
import DeliveryMap from './exemples/DeliveryMap';
import OptimizedDeliveryList from './exemples/OptimizedDeliveryList';
import ZestraCustomerList from './exemples/ZestraCustomerList';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🚀 Zestra Capital - React Hooks Practice</h1>
      
      <hr />
      <h2>1. useState: Order Status Card</h2>
      <OrderStatusCard />

      <hr />
      <h2>2. useEffect: Delivery List</h2>
      <DeliveryList />

      <hr />
      <h2>3. useRef: Delivery Map</h2>
      <DeliveryMap />

      <hr />
      <h2>4. useMemo: Optimized Delivery List</h2>
      <OptimizedDeliveryList />
      <hr />
      <h2>5. useEffect: Real API Fetch</h2>
      <ZestraCustomerList />
    </div>
  );
}

export default App;