import React from 'react';
import { ShoppingCart, Bug } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface HeaderProps {
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const { state } = useCart();
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-green-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bug className="h-8 w-8" />
            <h1 className="text-2xl font-bold">InsectoShop</h1>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-green-200 transition-colors">Inicio</a>
            <a href="#" className="hover:text-green-200 transition-colors">Catálogo</a>
            <a href="#" className="hover:text-green-200 transition-colors">Cuidados</a>
            <a href="#" className="hover:text-green-200 transition-colors">Contacto</a>
          </nav>

          <button
            onClick={onCartClick}
            className="relative bg-green-700 hover:bg-green-600 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
          >
            <ShoppingCart className="h-5 w-5" />
            <span>Carrito</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;