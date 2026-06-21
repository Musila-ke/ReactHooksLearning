import React, { useState, useEffect } from 'react';

function ZestraCustomerList() {
  // 1. Set up state to hold our data, loading status, and errors
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. The useEffect Hook
  useEffect(() => {
    console.log("🚀 Effect triggered: Fetching customers from external API...");

    // We define an async function inside the effect because useEffect 
    // callback itself cannot be async.
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        setError(null); // Clear previous errors

        // Fetching from a real external API
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        
        // Simulate a slow network for 1 second so you can see the loading state
        setTimeout(() => {
          setCustomers(data);
          setLoading(false);
          console.log("✅ Success! Customers loaded:", data);
        }, 1000);

      } catch (err) {
        console.error("❌ Failed to fetch:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    // 3. Call the function
    fetchCustomers();

  }, []); // <-- THE DEPENDENCY ARRAY. Empty [] means "run ONLY ONCE when the component mounts"

  // 4. Render different UI based on the state
  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: '#004085', backgroundColor: '#cce5ff', borderRadius: '8px' }}>
        ⏳ Loading Zestra Customer Directory...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: '#721c24', backgroundColor: '#f8d7da', borderRadius: '8px' }}>
        ❌ Error fetching data: {error}
      </div>
    );
  }

  // 5. Render the actual data
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>📋 Zestra Registered Customers</h2>
      <p style={{ color: '#666' }}>Fetched from external API using useEffect</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
        {customers.map(customer => (
          <div 
            key={customer.id} 
            style={{ 
              padding: '15px', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              backgroundColor: '#f9f9f9',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{customer.name}</h3>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>🏢 <strong>Company:</strong> {customer.company.name}</p>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>📧 <strong>Email:</strong> {customer.email}</p>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>📞 <strong>Phone:</strong> {customer.phone}</p>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>🌐 <strong>City:</strong> {customer.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ZestraCustomerList;