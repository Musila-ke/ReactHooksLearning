import React, { createContext, useContext, useState } from 'react';

// Step 1: Create the context
const AuthContext = createContext(null);

// Step 2: Create a provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (username, password) => {
    // Simulated login - replace with real API call
    if (username === 'driver1' && password === 'password123') {
      const userData = {
        id: 1,
        username: 'driver1',
        name: 'Valentin Zirimwabagabo',
        role: 'driver',
        token: 'fake-jwt-token-12345'
      };
      setUser(userData);
      setIsAuthenticated(true);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Step 3: Create a custom hook to use the context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Step 4: Example components using the context

function LoginScreen() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(username, password);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '20px' }}>
      <h2>Login to Zestra Delivery</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Username (try: driver1)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="password"
          placeholder="Password (try: password123)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button type="submit">Login</button>
    </form>
  );
}

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: '20px' }}>
      <h2>Welcome, {user?.name}!</h2>
      <p>Role: {user?.role}</p>
      <p>User ID: {user?.id}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

function NavigationBar() {
  const { isAuthenticated, user } = useAuth();

  return (
    <nav style={{ 
      padding: '10px', 
      backgroundColor: '#333', 
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between'
    }}>
      <div>Zestra Capital Delivery</div>
      <div>
        {isAuthenticated ? (
          <span>Logged in as: {user?.username}</span>
        ) : (
          <span>Not logged in</span>
        )}
      </div>
    </nav>
  );
}

// Step 5: Main App component
function App() {
  const { isAuthenticated } = useAuth();

  return (
    <AuthProvider>
      <NavigationBar />
      {isAuthenticated ? <Dashboard /> : <LoginScreen />}
    </AuthProvider>
  );
}

export default App;