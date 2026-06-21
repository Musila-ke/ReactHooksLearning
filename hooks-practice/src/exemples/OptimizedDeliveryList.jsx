import React, { useState, useMemo } from 'react';

function OptimizedDeliveryList() {
  const [deliveries, setDeliveries] = useState([
    { id: 1, customer: 'John Doe', status: 'delivered', amount: 1500, date: '2026-06-15' },
    { id: 2, customer: 'Jane Smith', status: 'pending', amount: 2300, date: '2026-06-16' },
    { id: 3, customer: 'Bob Johnson', status: 'out_for_delivery', amount: 890, date: '2026-06-16' },
    { id: 4, customer: 'Alice Williams', status: 'delivered', amount: 3200, date: '2026-06-17' },
    { id: 5, customer: 'Charlie Brown', status: 'pending', amount: 1750, date: '2026-06-17' },
    { id: 6, customer: 'Diana Prince', status: 'delivered', amount: 4100, date: '2026-06-18' },
    { id: 7, customer: 'Eve Adams', status: 'out_for_delivery', amount: 950, date: '2026-06-18' },
    { id: 8, customer: 'Frank Miller', status: 'pending', amount: 2800, date: '2026-06-19' },
  ]);

  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');

  // WITHOUT useMemo - this runs on EVERY render (inefficient!)
  const inefficientFilteredDeliveries = deliveries.filter(delivery => {
    console.log('🔄 Running inefficient filter...');
    const matchesStatus = filterStatus === 'all' || delivery.status === filterStatus;
    const matchesSearch = delivery.customer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'amount') return b.amount - a.amount;
    return 0;
  });

  // WITH useMemo - this only runs when dependencies change (efficient!)
  const optimizedFilteredDeliveries = useMemo(() => {
    console.log('✅ Running optimized filter with useMemo...');
    
    let result = deliveries.filter(delivery => {
      const matchesStatus = filterStatus === 'all' || delivery.status === filterStatus;
      const matchesSearch = delivery.customer.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });

    // Sort the results
    result = [...result].sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'amount') return b.amount - a.amount;
      return 0;
    });

    return result;
  }, [deliveries, filterStatus, searchTerm, sortBy]); // Only re-run when these change

  // Calculate total revenue with useMemo
  const totalRevenue = useMemo(() => {
    console.log('💰 Calculating total revenue...');
    return optimizedFilteredDeliveries
      .filter(d => d.status === 'delivered')
      .reduce((sum, delivery) => sum + delivery.amount, 0);
  }, [optimizedFilteredDeliveries]);

  // Calculate statistics
  const stats = useMemo(() => {
    console.log('📊 Calculating statistics...');
    return {
      total: optimizedFilteredDeliveries.length,
      delivered: optimizedFilteredDeliveries.filter(d => d.status === 'delivered').length,
      pending: optimizedFilteredDeliveries.filter(d => d.status === 'pending').length,
      outForDelivery: optimizedFilteredDeliveries.filter(d => d.status === 'out_for_delivery').length,
    };
  }, [optimizedFilteredDeliveries]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Optimized Delivery List - useMemo Demo</h2>
      
      <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#fff3cd' }}>
        <strong>💡 Open your browser console!</strong> Watch the difference between 
        inefficient (🔄) and optimized (✅) filtering.
      </div>

      {/* Filters */}
      <div style={{ marginBottom: '15px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Search customer..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '5px' }}
        />
        
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ padding: '5px' }}
        >
          <option value="all">All Statuses</option>
          <option value="delivered">Delivered</option>
          <option value="pending">Pending</option>
          <option value="out_for_delivery">Out for Delivery</option>
        </select>

        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: '5px' }}
        >
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
      </div>

      {/* Statistics */}
      <div style={{ 
        marginBottom: '15px', 
        padding: '10px', 
        backgroundColor: '#d4edda',
        borderRadius: '4px'
      }}>
        <strong>Statistics:</strong><br />
        Total Deliveries: {stats.total} | 
        Delivered: {stats.delivered} | 
        Pending: {stats.pending} | 
        Out for Delivery: {stats.outForDelivery} | 
        <strong> Total Revenue: KES {totalRevenue.toLocaleString()}</strong>
      </div>

      {/* Delivery List */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#333', color: 'white' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Order #</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Customer</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Amount</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {optimizedFilteredDeliveries.map(delivery => (
            <tr key={delivery.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>#{delivery.id}</td>
              <td style={{ padding: '10px' }}>{delivery.customer}</td>
              <td style={{ padding: '10px' }}>
                <span style={{
                  padding: '3px 8px',
                  borderRadius: '3px',
                  backgroundColor: 
                    delivery.status === 'delivered' ? '#d4edda' :
                    delivery.status === 'pending' ? '#fff3cd' : '#cce5ff',
                  color: 
                    delivery.status === 'delivered' ? '#155724' :
                    delivery.status === 'pending' ? '#856404' : '#004085'
                }}>
                  {delivery.status.replace('_', ' ')}
                </span>
              </td>
              <td style={{ padding: '10px' }}>KES {delivery.amount.toLocaleString()}</td>
              <td style={{ padding: '10px' }}>{delivery.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {optimizedFilteredDeliveries.length === 0 && (
        <p style={{ textAlign: 'center', color: '#666' }}>No deliveries found.</p>
      )}
    </div>
  );
}

export default OptimizedDeliveryList;