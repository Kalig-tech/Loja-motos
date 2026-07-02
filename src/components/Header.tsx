import React from 'react';
import { ShoppingCart, User, Menu, X, Landmark, Compass, Wrench, CalendarDays, Info } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  activeTab: 'home' | 'inventory' | 'configurator' | 'appointments' | 'about';
  setActiveTab: (tab: 'home' | 'inventory' | 'configurator' | 'appointments' | 'about') => void;
  cart: CartItem[];
  setIsCartOpen: (isOpen: boolean) => void;
  scrollToSection?: (id: string) => void;
}

export default function Header({ activeTab, setActiveTab, cart, setIsCartOpen, scrollToSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navItems = [
    { id: 'inventory' as const, label: 'Inventário', icon: Compass },
    { id: 'configurator' as const, label: 'Configurador', icon: Wrench },
    { id: 'about' as const, label: 'Sobre Nós', icon: Info },
    { id: 'appointments' as const, label: 'Minha Garagem', icon: CalendarDays },
  ];

  const handleNavClick = (tabId: 'inventory' | 'configurator' | 'appointments' | 'about') => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <nav className="flex justify-between items-center px-4 md:px-16 py-4 max-w-7xl mx-auto">
        {/* Brand Logo */}
        <div 
          onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="font-display text-lg md:text-2xl font-bold tracking-tighter cursor-pointer hover:text-brand-orange transition-colors"
        >
          VELOCITY <span className="text-white/60 font-medium font-sans text-sm tracking-widest ml-1">CUSTOMS</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-mono text-xs uppercase tracking-widest relative pb-1 flex items-center gap-1.5 transition-all duration-200 ${
                  isActive 
                    ? 'text-white font-bold border-b-2 border-brand-orange' 
                    : 'text-[#c4c7c7] hover:text-white'
                }`}
              >
                <Icon size={13} className={isActive ? 'text-brand-orange' : 'text-current'} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex gap-3 items-center">
          {/* Cart Button */}
          <button 
            id="cart-button"
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-sm border border-white/10 hover:border-brand-orange hover:bg-white/5 active:scale-95 transition-all group"
            title="Carrinho de Compras"
          >
            <ShoppingCart size={18} className="text-[#e5e2e1] group-hover:text-brand-orange transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-orange text-black font-display font-bold text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#0A0A0A]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Profile / Garagem Button */}
          <button 
            id="profile-button"
            onClick={() => handleNavClick('appointments')}
            className={`p-2 rounded-sm border hover:bg-white/5 active:scale-95 transition-all group ${
              activeTab === 'appointments' ? 'border-brand-orange bg-brand-orange/10' : 'border-white/10'
            }`}
            title="Sua Garagem (Consultas e Builds)"
          >
            <User size={18} className={`group-hover:text-brand-orange transition-colors ${
              activeTab === 'appointments' ? 'text-brand-orange' : 'text-[#e5e2e1]'
            }`} />
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-sm border border-white/10 hover:border-white/30 text-[#e5e2e1]"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0A0A0A] px-4 py-6 space-y-4 animate-fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left font-mono text-xs uppercase tracking-widest py-2.5 px-3 rounded-sm flex items-center gap-3 transition-colors ${
                  isActive 
                    ? 'bg-brand-orange/15 text-brand-orange border-l-2 border-brand-orange' 
                    : 'text-[#c4c7c7] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
