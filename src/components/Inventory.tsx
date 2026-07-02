import React, { useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, ChevronRight, X, Flame, Shield, HelpCircle, Check, Wrench, Ticket } from 'lucide-react';
import { MOTORCYCLES } from '../data';
import { Motorcycle } from '../types';

interface InventoryProps {
  onSelectCustomize: (bikeId: string) => void;
  onSelectBook: (bikeId: string) => void;
}

export default function Inventory({ onSelectCustomize, onSelectBook }: InventoryProps) {
  const [search, setSearch] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<'All' | 'Bobber' | 'Cafe Racer' | 'Cruiser'>('All');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [selectedBike, setSelectedBike] = useState<Motorcycle | null>(null);

  // Filter & sort logic
  const filteredBikes = MOTORCYCLES.filter(bike => {
    const matchesSearch = bike.name.toLowerCase().includes(search.toLowerCase()) || 
                          bike.description.toLowerCase().includes(search.toLowerCase());
    const matchesStyle = selectedStyle === 'All' || bike.style === selectedStyle;
    return matchesSearch && matchesStyle;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0; // default
  });

  return (
    <section className="bg-[#0A0A0A] py-12 px-4 md:px-16 max-w-7xl mx-auto border-t border-white/5">
      
      {/* Header and Filter tools */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <span className="font-mono text-xs text-brand-orange tracking-widest uppercase mb-2 block">SHOWROOM EXCLUSIVO</span>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight uppercase">NOSSO INVENTÁRIO</h2>
          <p className="font-sans text-xs md:text-sm text-[#c4c7c7] mt-2 max-w-md">
            Cada máquina representa o ápice da engenharia mecânica refinada. Explore o portfólio e selecione sua próxima companheira de asfalto.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="w-full md:w-auto flex flex-wrap gap-3 items-center">
          {/* Search box */}
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input
              type="text"
              placeholder="Buscar máquina..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#141313] border border-white/10 text-white font-sans text-xs rounded-sm pl-10 pr-4 py-3 focus:border-brand-orange outline-none transition-colors"
            />
          </div>

          {/* Sorter selection */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="appearance-none bg-[#141313] border border-white/10 text-white font-mono text-xs rounded-sm pl-4 pr-10 py-3 focus:border-brand-orange outline-none transition-colors cursor-pointer uppercase"
            >
              <option value="default">Ordenação Padrão</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
            </select>
            <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={14} />
          </div>
        </div>
      </div>

      {/* Style quick filter tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4">
        {(['All', 'Bobber', 'Cafe Racer', 'Cruiser'] as const).map(style => (
          <button
            key={style}
            onClick={() => setSelectedStyle(style)}
            className={`px-4 py-2 font-mono text-xs uppercase tracking-wider rounded-sm transition-all ${
              selectedStyle === style
                ? 'bg-brand-orange text-black font-bold'
                : 'text-[#c4c7c7] hover:bg-white/5 hover:text-white'
            }`}
          >
            {style === 'All' ? 'Ver Todos os Estilos' : style}
          </button>
        ))}
      </div>

      {/* Showroom Cards Grid */}
      {filteredBikes.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-white/10 rounded-sm">
          <p className="font-mono text-xs text-[#c4c7c7] uppercase">Nenhuma máquina corresponde aos filtros ativos.</p>
          <button onClick={() => { setSearch(''); setSelectedStyle('All'); }} className="mt-4 font-mono text-xs text-brand-orange hover:underline uppercase">Limpar Filtros</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBikes.map(bike => (
            <div 
              key={bike.id}
              onClick={() => setSelectedBike(bike)}
              className="group cursor-pointer bg-[#141313] border border-white/10 hover:border-accent-chrome rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 h-full"
            >
              {/* Image Container with tag */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black/30">
                <img 
                  src={bike.image} 
                  alt={bike.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141313] via-transparent to-transparent opacity-85"></div>
                
                {/* Float Category Category */}
                <div className="absolute top-4 left-4 bg-brand-orange text-black font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 font-bold">
                  {bike.category}
                </div>

                <div className="absolute top-4 right-4 bg-black/80 border border-white/10 text-white font-mono text-[9px] uppercase tracking-wider px-2.5 py-1">
                  {bike.style}
                </div>
              </div>

              {/* Body details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between bg-[#141313]">
                <div className="space-y-2">
                  <h3 className="font-display text-md uppercase group-hover:text-brand-orange transition-colors duration-300">{bike.name}</h3>
                  <p className="font-sans text-xs text-[#c4c7c7] line-clamp-2 leading-relaxed">{bike.description}</p>
                </div>

                {/* Instant specs readouts (Telemetry) */}
                <div className="grid grid-cols-2 gap-2 border-t border-b border-white/5 py-3 font-mono text-[10px] text-[#c4c7c7]">
                  <div>
                    <span className="block text-brand-orange text-[8px] tracking-wider uppercase font-bold">MOTORIZAÇÃO</span>
                    <span className="truncate block font-medium text-white">{bike.specifications.engine.split(' ')[0]} {bike.specifications.engine.split(' ')[1]}</span>
                  </div>
                  <div>
                    <span className="block text-brand-orange text-[8px] tracking-wider uppercase font-bold">TORQUE</span>
                    <span className="truncate block font-medium text-white">{bike.specifications.torque.split(' a')[0]}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <div>
                    <span className="block font-mono text-[8px] text-[#c4c7c7] tracking-widest uppercase">VALOR REFINADO</span>
                    <span className="font-display text-md text-white font-bold">R$ {bike.price.toLocaleString('pt-BR')}</span>
                  </div>
                  <button className="h-9 w-9 bg-white/5 border border-white/10 hover:bg-brand-orange hover:text-black hover:border-brand-orange transition-colors flex items-center justify-center rounded-sm">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Specifications Details Dialog Modal */}
      {selectedBike && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-4xl bg-[#141313] border border-white/15 rounded-sm overflow-hidden flex flex-col max-h-[95vh] animate-slide-up">
            
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-[#0A0A0A]">
              <div className="flex items-center gap-2">
                <span className="bg-brand-orange text-black font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 font-bold">{selectedBike.category}</span>
                <h4 className="font-display text-sm uppercase tracking-wider text-white">{selectedBike.name}</h4>
              </div>
              <button 
                onClick={() => setSelectedBike(null)}
                className="p-1 text-[#c4c7c7] hover:text-white transition-colors hover:bg-white/5 rounded-sm"
              >
                <X size={20} />
              </button>
            </div>

            {/* Spec Content (Scrollable) */}
            <div className="overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2">
                
                {/* Left Side: Heavy Hero Image & Highlights */}
                <div className="p-6 md:p-8 bg-[#0E0E0E] flex flex-col justify-between border-r border-white/5">
                  <div className="space-y-6">
                    <div className="relative aspect-[16/10] bg-black/40 rounded-sm overflow-hidden">
                      <img 
                        src={selectedBike.image} 
                        alt={selectedBike.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <h5 className="font-display text-xs uppercase tracking-wider text-brand-orange">Destaques Mecânicos</h5>
                      <ul className="space-y-2.5 font-sans text-xs text-[#c4c7c7]">
                        {selectedBike.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mt-1.5 shrink-0"></span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/5">
                    <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase mb-1">VALOR DE SHOWROOM</span>
                    <span className="font-display text-2xl text-white font-extrabold">R$ {selectedBike.price.toLocaleString('pt-BR')}</span>
                    <span className="font-sans text-[10px] text-[#c4c7c7] block mt-1">Disponível para entrega imediata em todo o Brasil.</span>
                  </div>
                </div>

                {/* Right Side: Detailed Diagnostics Tables */}
                <div className="p-6 md:p-8 space-y-6">
                  <div className="space-y-3">
                    <h5 className="font-display text-xs uppercase tracking-wider text-brand-orange">Ficha Diagnóstica Técnica</h5>
                    <p className="font-sans text-xs text-[#c4c7c7] leading-relaxed">{selectedBike.description}</p>
                  </div>

                  {/* Diagnostic Technical Specs Grid */}
                  <div className="border border-white/10 rounded-sm overflow-hidden font-mono text-xs">
                    <div className="grid grid-cols-2 border-b border-white/10 bg-[#0E0E0E] p-3 text-brand-orange uppercase text-[9px] font-bold tracking-widest">
                      <span>PARÂMETRO</span>
                      <span>ESPECIFICAÇÃO</span>
                    </div>
                    
                    <div className="grid grid-cols-2 border-b border-white/5 p-3 hover:bg-white/5 transition-colors">
                      <span className="text-[#c4c7c7] uppercase">Propulsão / Motor</span>
                      <span className="text-white font-medium">{selectedBike.specifications.engine}</span>
                    </div>
                    <div className="grid grid-cols-2 border-b border-white/5 p-3 hover:bg-white/5 transition-colors">
                      <span className="text-[#c4c7c7] uppercase">Potência Máxima</span>
                      <span className="text-white font-medium">{selectedBike.specifications.power}</span>
                    </div>
                    <div className="grid grid-cols-2 border-b border-white/5 p-3 hover:bg-white/5 transition-colors">
                      <span className="text-[#c4c7c7] uppercase">Torque Nominal</span>
                      <span className="text-white font-medium">{selectedBike.specifications.torque}</span>
                    </div>
                    <div className="grid grid-cols-2 border-b border-white/5 p-3 hover:bg-white/5 transition-colors">
                      <span className="text-[#c4c7c7] uppercase">Chassi / Estrutura</span>
                      <span className="text-white font-medium">{selectedBike.specifications.chassis}</span>
                    </div>
                    <div className="grid grid-cols-2 border-b border-white/5 p-3 hover:bg-white/5 transition-colors">
                      <span className="text-[#c4c7c7] uppercase">Velocidade Final</span>
                      <span className="text-white font-medium">{selectedBike.specifications.topSpeed}</span>
                    </div>
                    <div className="grid grid-cols-2 p-3 hover:bg-white/5 transition-colors">
                      <span className="text-[#c4c7c7] uppercase">Peso Homologado</span>
                      <span className="text-white font-medium">{selectedBike.specifications.weight}</span>
                    </div>
                  </div>

                  {/* Trust Factors */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="border border-white/5 p-3 rounded-sm bg-black/20 flex gap-2.5 items-start">
                      <Shield size={16} className="text-brand-orange shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono text-[9px] font-bold text-white uppercase block">SELADO DE FÁBRICA</span>
                        <span className="font-sans text-[9px] text-[#c4c7c7] leading-normal">Inspeção profunda de 120 pontos certificada.</span>
                      </div>
                    </div>

                    <div className="border border-white/5 p-3 rounded-sm bg-black/20 flex gap-2.5 items-start">
                      <Flame size={16} className="text-brand-orange shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono text-[9px] font-bold text-white uppercase block">CUSTOMIZÁVEL</span>
                        <span className="font-sans text-[9px] text-[#c4c7c7] leading-normal">Nossos engenheiros adaptam a ergonomia do piloto.</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Footer Navigation CTA */}
            <div className="px-6 py-4 border-t border-white/10 bg-[#0A0A0A] flex flex-wrap gap-3 justify-end">
              <button 
                onClick={() => setSelectedBike(null)}
                className="px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-[#c4c7c7] hover:text-white transition-colors"
              >
                Voltar Showroom
              </button>

              <button 
                onClick={() => {
                  const bikeId = selectedBike.id;
                  setSelectedBike(null);
                  onSelectBook(bikeId);
                }}
                className="flex items-center gap-1.5 border border-brand-orange/40 text-brand-orange px-5 py-2.5 font-mono text-xs uppercase tracking-widest rounded-sm hover:bg-brand-orange/10 transition-all"
              >
                <Ticket size={14} />
                Agendar Consultoria
              </button>

              <button 
                onClick={() => {
                  const bikeId = selectedBike.id;
                  setSelectedBike(null);
                  onSelectCustomize(bikeId);
                }}
                className="flex items-center gap-1.5 bg-brand-orange text-black px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:brightness-110 orange-glow-btn transition-all"
              >
                <Wrench size={14} />
                Customizar Máquina
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
