import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SearchProvider } from './contexts/SearchContext';
import HomePage from './pages/HomePage';
import RestaurantMenu from './pages/RestaurantMenu';
import LoginSignup from './components/LoginSignup';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';

function App() {
  return (
    <SearchProvider>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginSignup />} />
          <Route 
            path="/restaurant/:id" 
            element={
              <ProtectedRoute requireAuth={false}>
                <RestaurantMenu />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </SearchProvider>
  );
}

export default App;
