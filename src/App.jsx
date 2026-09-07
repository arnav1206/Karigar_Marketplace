import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marketplace from './components/Marketplace';
import AICatalogGenerator from './components/AICatalogGenerator';
import ArtisanDetailModal from './components/ArtisanDetailModal';
import CustomCommissionModal from './components/CustomCommissionModal';
import KarigarDashboard from './components/KarigarDashboard';
import PitchDeckModal from './components/PitchDeckModal';
import TeamObsidiansSection from './components/TeamObsidiansSection';
import Footer from './components/Footer';
import { PRODUCTS_DATA, ARTISANS_DATA, DEMO_ORDERS } from './data/mockData';

export default function App() {
  const [currentView, setCurrentView] = useState('marketplace'); // 'marketplace' or 'dashboard'
  const [products, setProducts] = useState(PRODUCTS_DATA);
  const [artisans, setArtisans] = useState(ARTISANS_DATA);
  const [orders, setOrders] = useState(DEMO_ORDERS);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isAICatalogOpen, setIsAICatalogOpen] = useState(false);
  const [isDeckOpen, setIsDeckOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedArtisan, setSelectedArtisan] = useState(null);
  const [customProductTarget, setCustomProductTarget] = useState(null);

  const handleProductCreated = (newProduct) => {
    setProducts([newProduct, ...products]);
  };

  const handleOrderCreated = (newOrder) => {
    setOrders([newOrder, ...orders]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090D16] text-slate-100">
      {/* Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenDeck={() => setIsDeckOpen(true)}
        onOpenAICatalog={() => setIsAICatalogOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'marketplace' ? (
          <>
            <Hero
              onExplore={() => {
                const el = document.getElementById('marketplace-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenAICatalog={() => setIsAICatalogOpen(true)}
              onOpenDeck={() => setIsDeckOpen(true)}
              setSearchQuery={setSearchQuery}
            />

            <div id="marketplace-section">
              <Marketplace
                products={products}
                artisans={artisans}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onSelectArtisan={(a) => setSelectedArtisan(a)}
                onRequestCustom={(p) => setCustomProductTarget(p)}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            </div>

            <TeamObsidiansSection onOpenDeck={() => setIsDeckOpen(true)} />
          </>
        ) : (
          <KarigarDashboard
            onOpenAICatalog={() => setIsAICatalogOpen(true)}
            orders={orders}
          />
        )}
      </main>

      {/* Modals */}
      <AICatalogGenerator
        isOpen={isAICatalogOpen}
        onClose={() => setIsAICatalogOpen(false)}
        onProductCreated={handleProductCreated}
      />

      <ArtisanDetailModal
        product={selectedProduct}
        artisan={selectedArtisan}
        isOpen={!!selectedProduct || !!selectedArtisan}
        onClose={() => {
          setSelectedProduct(null);
          setSelectedArtisan(null);
        }}
        onRequestCustom={(p) => setCustomProductTarget(p)}
      />

      <CustomCommissionModal
        product={customProductTarget}
        isOpen={!!customProductTarget}
        onClose={() => setCustomProductTarget(null)}
        onOrderCreated={handleOrderCreated}
      />

      <PitchDeckModal
        isOpen={isDeckOpen}
        onClose={() => setIsDeckOpen(false)}
      />

      {/* Footer */}
      <Footer onOpenDeck={() => setIsDeckOpen(true)} />
    </div>
  );
}