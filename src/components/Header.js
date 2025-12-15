import React from 'react';
import { ShoppingCart, Package } from 'lucide-react';
import { useSelector } from 'react-redux';

function Header({ onNavigate, currentView }) {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('products')}>
            <Package className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">ShopHub</h1>
          </div>

          <nav className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('products')}
              className={`font-medium ${
                currentView === 'products' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className="relative"
            >
              <ShoppingCart
                className={`w-6 h-6 ${
                  currentView === 'cart' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;