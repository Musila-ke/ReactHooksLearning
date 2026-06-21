import React, { useRef, useState, useEffect } from 'react';

function DeliveryMapComponent() {
  // Ref to store the map instance (won't cause re-renders)
  const mapInstanceRef = useRef(null);
  
  // Ref to store the marker (won't cause re-renders)
  const markerRef = useRef(null);
  
  // Ref to access the input DOM element directly
  const addressInputRef = useRef(null);
  
  // Regular state for things that need UI updates
  const [currentLocation, setCurrentLocation] = useState({ lat: -1.2921, lng: 36.8219 }); // Nairobi
  const [deliveryAddress, setDeliveryAddress] = useState('');

  // Simulate initializing a map (like Google Maps or Mapbox)
  useEffect(() => {
    // In real app: const map = new google.maps.Map(mapContainerRef.current, {...})
    mapInstanceRef.current = {
      center: currentLocation,
      zoom: 12,
      markers: [],
      panTo: function(coords) {
        this.center = coords;
        console.log('Map panned to:', coords);
      }
    };
    
    console.log('Map initialized:', mapInstanceRef.current);
    
    // Focus the input field when component loads
    addressInputRef.current?.focus();
  }, []);

  // Update driver location (simulating GPS updates)
  const updateDriverLocation = (newLat, newLng) => {
    const newLocation = { lat: newLat, lng: newLng };
    setCurrentLocation(newLocation);
    
    // Update map without causing re-render
    if (mapInstanceRef.current) {
      mapInstanceRef.current.panTo(newLocation);
    }
    
    // Update marker without re-render
    if (markerRef.current) {
      markerRef.current.setPosition(newLocation);
    } else {
      // Create new marker
      markerRef.current = {
        position: newLocation,
        title: 'Driver Location'
      };
      mapInstanceRef.current.markers.push(markerRef.current);
    }
    
    console.log('Driver location updated:', newLocation);
    console.log('Current markers:', mapInstanceRef.current.markers);
  };

  // Focus input field on button click
  const focusInput = () => {
    addressInputRef.current?.focus();
  };

  // Clear input field
  const clearInput = () => {
    addressInputRef.current.value = '';
    setDeliveryAddress('');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Delivery Map - Zestra Capital</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <label>
          Delivery Address:
          <input
            ref={addressInputRef}
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="Enter delivery address"
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <button onClick={focusInput} style={{ marginRight: '10px' }}>
          Focus Input
        </button>
        <button onClick={clearInput} style={{ marginRight: '10px' }}>
          Clear Input
        </button>
        <button onClick={() => updateDriverLocation(-1.2921, 36.8219)}>
          Update Location (Nairobi CBD)
        </button>
      </div>

      <div style={{ 
        width: '100%', 
        height: '300px', 
        backgroundColor: '#e0e0e0',
        border: '2px solid #333',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div>
          <p><strong>Map Container</strong></p>
          <p>Current Location: {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}</p>
          <p>Markers on map: {mapInstanceRef.current?.markers.length || 0}</p>
          <p style={{ fontSize: '12px', color: '#666' }}>
            (In production, this would be a real Google Maps/Mapbox instance)
          </p>
        </div>
      </div>

      <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f5f5f5' }}>
        <h4>useRef vs useState Demo:</h4>
        <p>
          <strong>mapInstanceRef</strong> stores the map object without triggering re-renders.<br />
          <strong>currentLocation</strong> (useState) triggers re-render when updated.<br />
          <strong>addressInputRef</strong> gives direct DOM access to the input element.
        </p>
      </div>
    </div>
  );
}

export default DeliveryMapComponent;