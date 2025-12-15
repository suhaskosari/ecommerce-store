import React, { useState } from 'react';
import Header from './components/Header';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  const [currentView, setCurrentView] = useState('products');

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={handleNavigate} currentView={currentView} />
      
      {currentView === 'products' && <ProductsPage />}
      {currentView === 'cart' && <CartPage onNavigate={handleNavigate} />}
      {currentView === 'checkout' && <CheckoutPage onNavigate={handleNavigate} />}
    </div>
  );
}

export default App;