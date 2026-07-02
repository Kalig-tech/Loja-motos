import React from 'react';
import { Globe, Instagram, Mail, ShieldAlert, BookOpen, Compass, Wrench } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'inventory' | 'configurator' | 'appointments' | 'about') => void;
  onBookConsultation: () => void;
}

export default function Footer({ setActiveTab, onBookConsultation }: FooterProps) {
  
  const handleTabClick = (tab: 'home' | 'inventory' | 'configurator' | 'appointments' | 'about') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0E0E0E] border-t border-white/10 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-4 md:px-16 max-w-7xl mx-auto">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <div className="font-display text-lg md:text-xl font-bold tracking-tighter text-white uppercase">
            VELOCITY <span className="text-[#c4c7c7] font-medium font-sans text-xs tracking-widest ml-1">CUSTOMS</span>
          </div>
          <p className="font-sans text-xs text-[#c4c7c7] max-w-xs leading-relaxed">
            Curadoria de motos customizadas de alto desempenho. Onde a engenharia cirúrgica e a arte autoral se fundem no asfalto.
          </p>
          
          {/* Social icons */}
          <div className="flex gap-4 pt-1">
            <a href="#" className="p-2 border border-white/10 rounded-sm hover:border-brand-orange hover:text-brand-orange transition-colors text-[#c4c7c7]">
              <Globe size={15} />
            </a>
            <a href="#" className="p-2 border border-white/10 rounded-sm hover:border-brand-orange hover:text-brand-orange transition-colors text-[#c4c7c7]">
              <Instagram size={15} />
            </a>
            <a href="#" className="p-2 border border-white/10 rounded-sm hover:border-brand-orange hover:text-brand-orange transition-colors text-[#c4c7c7]">
              <Mail size={15} />
            </a>
          </div>
        </div>

        {/* Navigation Map Column */}
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] tracking-widest text-white uppercase font-bold">NAVEGAÇÃO</h4>
            <ul className="space-y-2.5 font-sans text-xs text-[#c4c7c7]">
              <li>
                <button onClick={() => handleTabClick('inventory')} className="hover:text-brand-orange transition-colors uppercase tracking-wider text-left block">
                  Inventário
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('configurator')} className="hover:text-brand-orange transition-colors uppercase tracking-wider text-left block">
                  Configurador
                </button>
              </li>
              <li>
                <button onClick={onBookConsultation} className="hover:text-brand-orange transition-colors uppercase tracking-wider text-left block">
                  Agendar Visita
                </button>
              </li>
              <li>
                <button onClick={() => handleTabClick('appointments')} className="hover:text-brand-orange transition-colors uppercase tracking-wider text-left block">
                  Minha Garagem
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono text-[10px] tracking-widest text-white uppercase font-bold">LEGAL</h4>
            <ul className="space-y-2.5 font-sans text-xs text-[#c4c7c7]">
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors uppercase tracking-wider block">
                  Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors uppercase tracking-wider block">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors uppercase tracking-wider block">
                  Garantia Gold
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Showroom Coordinates & Hours */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] tracking-widest text-white uppercase font-bold">SHOWROOM SÃO PAULO</h4>
          <p className="font-sans text-xs text-[#c4c7c7] leading-relaxed">
            Av. Europa, 1200 — Jardim Europa<br />
            São Paulo - SP, Brasil
          </p>
          <div className="pt-2 font-mono text-[10px] text-brand-orange space-y-1">
            <p>SEGUNDA À SEXTA: 09:00 — 20:00</p>
            <p>SÁBADO: 10:00 — 16:00</p>
          </div>
        </div>

      </div>

      <div className="mt-16 text-center border-t border-white/5 pt-8">
        <p className="font-mono text-[10px] text-[#c4c7c7] tracking-wider">
          © 2024 VELOCITY CUSTOMS. CRAFTED FOR THE BOLD.
        </p>
      </div>
    </footer>
  );
}
