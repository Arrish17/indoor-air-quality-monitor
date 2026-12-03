import React, { useState } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { Weather } from './components/Weather';
import { Profile } from './components/Profile';
import { Navigation } from './components/Navigation';

interface User {
  name: string;
  email: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('home');

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Dashboard
            user={user}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        );
      case 'weather':
        return <Weather />;
      case 'profile':
        return <Profile user={user} onLogout={handleLogout} />;
      case 'settings':
        return (
          <div className="min-h-screen bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800 flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-2xl font-bold mb-4">Settings</h1>
              <p>Settings page coming soon...</p>
            </div>
          </div>
        );
      default:
        return (
          <Dashboard
            user={user}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        );
    }
  };

  return (
    <div className="relative">
      {renderCurrentPage()}
      {currentPage !== 'home' && (
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      )}
    </div>
  );
}

export default App;