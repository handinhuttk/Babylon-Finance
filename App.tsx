import React, { useState } from 'react';
import LoginComponent from './components/LoginComponent';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a1f2e] to-[#0d1117] font-sans p-4">
        <LoginComponent onLoginSuccess={handleLogin} />
      </div>
    );
  }

  return <Dashboard />;
};

export default App;
