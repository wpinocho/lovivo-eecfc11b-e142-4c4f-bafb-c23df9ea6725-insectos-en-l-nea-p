import React, { useState, useMemo } from 'react';
import { CartProvider } from '../contexts/CartContext';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import ProductFilters from '../components/ProductFilters';
import Cart from '../components/Cart';
import { products } from '../data/products';

const Index = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  console.log('Index component rendered');
  console.log('Products loaded:', products.length);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
      const difficultyMatch = selectedDifficulty === 'all' || product.difficulty === selectedDifficulty;
      return categoryMatch && difficultyMatch;
    });
  }, [selectedCategory, selectedDifficulty]);

  console.log('Filtered products:', filteredProducts.length);

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header onCartClick={() => setIsCartOpen(true)} />
        
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Bienvenido a InsectoShop
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Descubre el fascinante mundo de los insectos
            </p>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Ofrecemos una amplia selección de insectos exóticos y domésticos, 
              perfectos para entusiastas, educadores y coleccionistas.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <ProductFilters
            selectedCategory={selectedCategory}
            selectedDifficulty={selectedDifficulty}
            onCategoryChange={setSelectedCategory}
            onDifficultyChange={setSelectedDifficulty}
          />

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Nuestros Productos
            </h2>
            <p className="text-gray-600">
              Mostrando {filteredProducts.length} productos
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No se encontraron productos con los filtros seleccionados.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-8 mt-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">InsectoShop</h3>
                <p className="text-gray-300">
                  Tu tienda especializada en insectos exóticos y domésticos.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Enlaces</h3>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="#" className="hover:text-white">Catálogo</a></li>
                  <li><a href="#" className="hover:text-white">Cuidados</a></li>
                  <li><a href="#" className="hover:text-white">Contacto</a></li>
                  <li><a href="#" className="hover:text-white">FAQ</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Contacto</h3>
                <p className="text-gray-300">
                  Email: info@insectoshop.com<br />
                  Teléfono: +1 234 567 8900
                </p>
              </div>
            </div>
            
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
              <p>&copy; 2024 InsectoShop. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>

        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </CartProvider>
  );
};

export default Index;