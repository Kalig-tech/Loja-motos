import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Landing from './components/Landing';
import Inventory from './components/Inventory';
import Configurator from './components/Configurator';
import Appointments from './components/Appointments';
import About from './components/About';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import CartModal from './components/CartModal';
import { Appointment, CustomBuild, CartItem } from './types';
import { MOTORCYCLES } from './data';

export default function App() {
  // Navigation & Screen Tabs
  const [activeTab, setActiveTab] = useState<'home' | 'inventory' | 'configurator' | 'appointments' | 'about'>('home');
  
  // Drawer & Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [selectedBookBikeId, setSelectedBookBikeId] = useState<string | undefined>(undefined);
  const [configBaseBikeId, setConfigBaseBikeId] = useState<string | undefined>(undefined);

  // Core Persistent State Pools
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [savedBuilds, setSavedBuilds] = useState<CustomBuild[]>([]);

  // Load Initial Pools on Mount
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('velocity_cart');
      const storedAppointments = localStorage.getItem('velocity_appointments');
      const storedBuilds = localStorage.getItem('velocity_saved_builds');

      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedAppointments) setAppointments(JSON.parse(storedAppointments));
      if (storedBuilds) setSavedBuilds(JSON.parse(storedBuilds));
    } catch (error) {
      console.error('Falha ao ler dados locais:', error);
    }
  }, []);

  // Save Pools on state changes
  useEffect(() => {
    localStorage.setItem('velocity_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('velocity_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('velocity_saved_builds', JSON.stringify(savedBuilds));
  }, [savedBuilds]);

  // Appointments Actions
  const handleAddAppointment = (app: Appointment) => {
    setAppointments(prev => [app, ...prev]);
  };

  const handleRemoveAppointment = (id: string) => {
    if (confirm('Deseja realmente cancelar este agendamento de consultoria?')) {
      setAppointments(prev => prev.filter(app => app.id !== id));
    }
  };

  const handleViewVoucher = (app: Appointment) => {
    setSelectedBookBikeId(app.bikeId);
    setIsBookOpen(true);
  };

  // Custom Builds Actions
  const handleAddBuild = (build: CustomBuild) => {
    setSavedBuilds(prev => [build, ...prev]);
  };

  const handleRemoveBuild = (id: string) => {
    if (confirm('Deseja remover esta customização salva da sua garagem?')) {
      setSavedBuilds(prev => prev.filter(bld => bld.id !== id));
    }
  };

  // Cart Actions
  const handleAddToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id || (i.name === item.name && i.details === item.details));
      if (existing) {
        return prev.map(i => i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [item, ...prev];
    });
  };

  const handleUpdateCartQuantity = (id: string, q: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item));
  };

  const handleRemoveCartItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Quick navigation helpers to bridge screens
  const handleSelectCustomize = (bikeId: string) => {
    setConfigBaseBikeId(bikeId);
    setActiveTab('configurator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBook = (bikeId: string) => {
    setSelectedBookBikeId(bikeId);
    setIsBookOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#e5e2e1] selection:bg-brand-orange selection:text-black font-sans antialiased flex flex-col justify-between">
      
      {/* Dynamic Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cart={cart}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main viewport transition zone */}
      <main className="flex-grow pt-16">
        {activeTab === 'home' && (
          <Landing 
            onExplore={() => setActiveTab('inventory')}
            onCustomize={() => handleSelectCustomize(MOTORCYCLES[0].id)}
            onBookConsultation={() => handleSelectBook(MOTORCYCLES[0].id)}
          />
        )}

        {activeTab === 'inventory' && (
          <Inventory 
            onSelectCustomize={handleSelectCustomize}
            onSelectBook={handleSelectBook}
          />
        )}

        {activeTab === 'configurator' && (
          <Configurator 
            onAddBuild={handleAddBuild}
            onAddToCart={handleAddToCart}
            savedBuilds={savedBuilds}
            initialBaseBikeId={configBaseBikeId}
          />
        )}

        {activeTab === 'appointments' && (
          <Appointments 
            appointments={appointments}
            savedBuilds={savedBuilds}
            onRemoveAppointment={handleRemoveAppointment}
            onRemoveBuild={handleRemoveBuild}
            onSelectCustomize={handleSelectCustomize}
            onAddToCart={handleAddToCart}
            onViewVoucher={handleViewVoucher}
          />
        )}

        {activeTab === 'about' && (
          <About />
        )}
      </main>

      {/* Integrated Sticky Footer */}
      <Footer 
        setActiveTab={setActiveTab}
        onBookConsultation={() => handleSelectBook(MOTORCYCLES[0].id)}
      />

      {/* Consultation Scheduling Dialog */}
      <ConsultationModal 
        isOpen={isBookOpen}
        onClose={() => setIsBookOpen(false)}
        selectedBikeId={selectedBookBikeId}
        onAddAppointment={handleAddAppointment}
      />

      {/* Shopping Cart Slider Drawer */}
      <CartModal 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
