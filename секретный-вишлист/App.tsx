
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { User } from './types';
import { storageService } from './services/storageService';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import CreateWishlist from './pages/CreateWishlist';
import WishlistOwnerView from './pages/WishlistOwnerView';
import WishlistGuestView from './pages/WishlistGuestView';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = storageService.getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const handleLogin = (email: string, name: string) => {
    const loggedInUser = storageService.login(email, name);
    setUser(loggedInUser);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    storageService.logout();
    setUser(null);
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-fcfaff">
        <div className="text-2xl font-display font-bold text-rose-500 animate-bounce">
          Загрузка ✨
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Routes>
        <Route 
          path="/" 
          element={user ? <Navigate to="/dashboard" /> : <LandingPage onLogin={handleLogin} />} 
        />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/create" 
          element={user ? <CreateWishlist user={user} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/wishlist/:id" 
          element={user ? <WishlistOwnerView user={user} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/share/:shareId" 
          element={<WishlistGuestView />} 
        />
      </Routes>
    </div>
  );
};

export default App;
