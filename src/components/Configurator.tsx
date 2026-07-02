import React, { useState, useEffect } from 'react';
import { Wrench, Check, RotateCcw, Heart, ShoppingCart, HelpCircle, Flame, ArrowRight, Gauge } from 'lucide-react';
import { MOTORCYCLES, BUILD_OPTIONS } from '../data';
import { CustomBuild, CartItem } from '../types';

interface ConfiguratorProps {
  onAddBuild: (build: CustomBuild) => void;
  onAddToCart: (item: CartItem) => void;
  savedBuilds: CustomBuild[];
  initialBaseBikeId?: string;
}

export default function Configurator({ onAddBuild, onAddToCart, savedBuilds, initialBaseBikeId }: ConfiguratorProps) {
  // Config state
  const [baseBikeId, setBaseBikeId] = useState(initialBaseBikeId || MOTORCYCLES[0].id);
  const [selectedColor, setSelectedColor] = useState(BUILD_OPTIONS.colors[0]);
  const [selectedExhaust, setSelectedExhaust] = useState(BUILD_OPTIONS.exhausts[0]);
  const [selectedSeat, setSelectedSeat] = useState(BUILD_OPTIONS.seats[0]);
  const [selectedHandlebar, setSelectedHandlebar] = useState(BUILD_OPTIONS.handlebars[0]);
  
  const [buildName, setBuildName] = useState('Minha Customização');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [cartSuccess, setCartSuccess] = useState(false);

  const baseBike = MOTORCYCLES.find(b => b.id === baseBikeId) || MOTORCYCLES[0];

  // Sync with initialBaseBikeId when it changes from parents (e.g. clicking customize on home/inventory)
  useEffect(() => {
    if (initialBaseBikeId) {
      setBaseBikeId(initialBaseBikeId);
    }
  }, [initialBaseBikeId]);

  // Set default build name when bike changes
  useEffect(() => {
    setBuildName(`Custom ${baseBike.name}`);
    setSaveSuccess(false);
    setCartSuccess(false);
  }, [baseBikeId]);

  // Reset choices
  const handleReset = () => {
    setSelectedColor(BUILD_OPTIONS.colors[0]);
    setSelectedExhaust(BUILD_OPTIONS.exhausts[0]);
    setSelectedSeat(BUILD_OPTIONS.seats[0]);
    setSelectedHandlebar(BUILD_OPTIONS.handlebars[0]);
    setBuildName(`Custom ${baseBike.name}`);
    setSaveSuccess(false);
    setCartSuccess(false);
  };

  // Calculations
  const totalPrice = baseBike.price + selectedColor.price + selectedExhaust.price + selectedSeat.price + selectedHandlebar.price;
  
  // Dynamic spec calculations based on parts
  const calculatePower = () => {
    const basePower = parseInt(baseBike.specifications.power);
    const addedPower = selectedExhaust.name.includes('Carbon') ? 8 
                     : selectedExhaust.name.includes('Slash-Cut') ? 5
                     : selectedExhaust.name.includes('Shorty') ? 4 
                     : 0;
    return `${basePower + addedPower} cv`;
  };

  const calculateWeight = () => {
    const baseWeight = parseInt(baseBike.specifications.weight);
    const savedWeight = selectedExhaust.name.includes('Carbon') ? -6
                      : selectedExhaust.name.includes('Shorty') ? -3
                      : 0;
    return `${baseWeight + savedWeight} kg`;
  };

  const calculateTopSpeed = () => {
    const baseSpeed = parseInt(baseBike.specifications.topSpeed);
    const addedSpeed = selectedExhaust.name.includes('Carbon') ? 5
                     : selectedExhaust.name.includes('Slash-Cut') ? 3
                     : 0;
    return `${baseSpeed + addedSpeed} km/h`;
  };

  const handleSaveBuild = () => {
    const newBuild: CustomBuild = {
      id: 'BLD-' + Math.floor(100000 + Math.random() * 900000),
      baseBikeId,
      name: buildName,
      color: selectedColor,
      exhaust: selectedExhaust,
      seat: selectedSeat,
      handlebar: selectedHandlebar,
      totalPrice,
      dateCreated: new Date().toLocaleDateString('pt-BR'),
    };
    onAddBuild(newBuild);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleAddToCart = () => {
    const detailString = `Cor: ${selectedColor.name}, Escape: ${selectedExhaust.name}, Assento: ${selectedSeat.name}, Guidão: ${selectedHandlebar.name}`;
    const cartItem: CartItem = {
      id: 'CRT-BLD-' + Date.now(),
      name: buildName,
      details: detailString,
      price: totalPrice,
      image: baseBike.image,
      quantity: 1,
      type: 'custom_build'
    };
    onAddToCart(cartItem);
    setCartSuccess(true);
    setTimeout(() => setCartSuccess(false), 3000);
  };

  return (
    <section className="bg-[#0A0A0A] py-12 px-4 md:px-16 max-w-7xl mx-auto border-t border-white/5">
      <div className="mb-12 text-center md:text-left">
        <span className="font-mono text-xs text-brand-orange tracking-widest uppercase mb-2 block">ATELIER AUTORAL</span>
        <h2 className="font-display text-3xl md:text-5xl tracking-tight uppercase">SALA DE CUSTOMIZAÇÃO</h2>
        <p className="font-sans text-xs md:text-sm text-[#c4c7c7] mt-3 max-w-xl">
          Selecione uma de nossas máquinas lendárias de fábrica e personalize cada componente mecânico para criar uma extensão pura da sua identidade.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Visual & Specifications Gauges (8 cols on desktop) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Showcase Canvas */}
          <div className="relative border border-white/10 bg-[#141313] rounded-sm p-4 md:p-8 overflow-hidden flex flex-col justify-between h-[450px]">
            {/* Ambient Lighting Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-0 pointer-events-none"></div>
            
            {/* Color Overlay Filter to simulate paint selection */}
            <div 
              className="absolute inset-0 mix-blend-color opacity-30 pointer-events-none transition-all duration-700 z-10"
              style={{ backgroundColor: selectedColor.hex }}
            ></div>

            {/* Top corner branding info */}
            <div className="relative z-20 flex justify-between items-start">
              <div>
                <span className="font-mono text-[9px] tracking-widest text-brand-orange uppercase">ESTÁGIO ATIVO</span>
                <input
                  type="text"
                  value={buildName}
                  onChange={(e) => setBuildName(e.target.value)}
                  className="bg-transparent text-white font-display text-lg border-b border-transparent hover:border-white/20 focus:border-brand-orange focus:outline-none transition-colors uppercase w-full max-w-[280px]"
                />
              </div>
              <button 
                onClick={handleReset}
                className="flex items-center gap-1 font-mono text-[9px] tracking-widest text-[#c4c7c7] hover:text-white transition-colors border border-white/10 px-2 py-1 bg-black/40"
              >
                <RotateCcw size={10} />
                RESETAR
              </button>
            </div>

            {/* Central Bike Image */}
            <div className="relative z-10 flex-1 flex items-center justify-center py-4">
              <img 
                src={baseBike.image} 
                alt={baseBike.name}
                className="max-h-[280px] object-contain transition-transform duration-500 scale-100 hover:scale-105"
              />
            </div>

            {/* Active parts summary */}
            <div className="relative z-20 grid grid-cols-2 md:grid-cols-4 gap-2 pt-4 border-t border-white/10 bg-black/40 p-3 rounded-sm font-mono text-[9px] text-[#c4c7c7]">
              <div>
                <span className="block text-brand-orange uppercase font-bold">PINTURA</span>
                <span className="text-white truncate block">{selectedColor.name}</span>
              </div>
              <div>
                <span className="block text-brand-orange uppercase font-bold">SISTEMA ESCAPE</span>
                <span className="text-white truncate block">{selectedExhaust.name}</span>
              </div>
              <div>
                <span className="block text-brand-orange uppercase font-bold">ASSENTO SOLO</span>
                <span className="text-white truncate block">{selectedSeat.name}</span>
              </div>
              <div>
                <span className="block text-brand-orange uppercase font-bold">DIREÇÃO</span>
                <span className="text-white truncate block">{selectedHandlebar.name}</span>
              </div>
            </div>
          </div>

          {/* Real-time Engineering Specifications (Bento metrics) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* Power metric */}
            <div className="border border-white/10 bg-[#141313] p-4 text-center rounded-sm">
              <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase mb-1">POTÊNCIA ATIVA</span>
              <div className="font-display text-xl md:text-2xl text-brand-orange tracking-tight flex items-center justify-center gap-1">
                <Flame size={16} className="text-brand-orange" />
                {calculatePower()}
              </div>
              <span className="font-sans text-[9px] text-[#c4c7c7] mt-0.5 block">{selectedExhaust.price > 0 ? 'Mapeamento Otimizado' : 'Fábrica'}</span>
            </div>

            {/* Torque metric */}
            <div className="border border-white/10 bg-[#141313] p-4 text-center rounded-sm">
              <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase mb-1">TORQUE MÁXIMO</span>
              <div className="font-display text-xl md:text-2xl text-white tracking-tight flex items-center justify-center gap-1">
                <Gauge size={16} className="text-white/60" />
                {baseBike.specifications.torque.split(' ')[0]} {baseBike.specifications.torque.split(' ')[1]}
              </div>
              <span className="font-sans text-[9px] text-[#c4c7c7] mt-0.5 block">{baseBike.specifications.torque.slice(7)}</span>
            </div>

            {/* Weight metric */}
            <div className="border border-white/10 bg-[#141313] p-4 text-center rounded-sm">
              <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase mb-1">PESO EM ORDEM</span>
              <div className="font-display text-xl md:text-2xl text-white tracking-tight">
                {calculateWeight()}
              </div>
              {selectedExhaust.name.includes('Carbon') ? (
                <span className="font-mono text-[9px] text-green-400 mt-0.5 block font-bold">-6 kg Aliviado</span>
              ) : (
                <span className="font-sans text-[9px] text-[#c4c7c7] mt-0.5 block">Distribuição 50/50</span>
              )}
            </div>

            {/* Top Speed metric */}
            <div className="border border-white/10 bg-[#141313] p-4 text-center rounded-sm">
              <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase mb-1">VELOCIDADE MAX</span>
              <div className="font-display text-xl md:text-2xl text-white tracking-tight">
                {calculateTopSpeed()}
              </div>
              <span className="font-sans text-[9px] text-[#c4c7c7] mt-0.5 block">Limitador Eletrônico</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Control Panel (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-white/10 bg-[#141313] p-6 rounded-sm space-y-6">
            
            {/* Step 1: Base Machine */}
            <div className="space-y-3">
              <h4 className="font-display text-xs tracking-wider uppercase text-white flex items-center gap-2">
                <span className="text-brand-orange font-bold font-mono">01.</span> ESCOLHA A MÁQUINA BASE
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {MOTORCYCLES.map(b => (
                  <button
                    key={b.id}
                    onClick={() => setBaseBikeId(b.id)}
                    className={`py-2.5 px-2 rounded-sm text-center border font-mono text-[10px] tracking-wider transition-all uppercase ${
                      baseBikeId === b.id
                        ? 'border-brand-orange bg-brand-orange/10 text-brand-orange font-bold'
                        : 'border-white/10 hover:border-white/30 text-white'
                    }`}
                  >
                    {b.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Paint Colors */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-display text-xs tracking-wider uppercase text-white flex items-center gap-2">
                  <span className="text-brand-orange font-bold font-mono">02.</span> PINTURA DO TANQUE
                </h4>
                <span className="font-mono text-[10px] text-brand-orange">
                  {selectedColor.price === 0 ? 'Fábrica' : `+ R$ ${selectedColor.price.toLocaleString('pt-BR')}`}
                </span>
              </div>
              <div className="flex gap-4 items-center">
                {BUILD_OPTIONS.colors.map(col => (
                  <button
                    key={col.name}
                    onClick={() => setSelectedColor(col)}
                    className={`w-10 h-10 rounded-full border-2 relative flex items-center justify-center transition-all hover:scale-110 ${
                      selectedColor.name === col.name ? 'border-brand-orange' : 'border-white/15'
                    }`}
                    style={{ backgroundColor: col.hex }}
                    title={col.name}
                  >
                    {selectedColor.name === col.name && (
                      <Check size={16} className={col.hex === '#A8A9AD' ? 'text-black' : 'text-white'} />
                    )}
                  </button>
                ))}
                <div className="ml-2">
                  <p className="font-mono text-[10px] uppercase text-white tracking-wide">{selectedColor.name}</p>
                  <p className="font-sans text-[9px] text-[#c4c7c7]">{selectedColor.description}</p>
                </div>
              </div>
            </div>

            {/* Step 3: Exhaust configuration */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-display text-xs tracking-wider uppercase text-white flex items-center gap-2">
                  <span className="text-brand-orange font-bold font-mono">03.</span> SISTEMA DE ESCAPAMENTO
                </h4>
                <span className="font-mono text-[10px] text-brand-orange">
                  {selectedExhaust.price === 0 ? 'Fábrica' : `+ R$ ${selectedExhaust.price.toLocaleString('pt-BR')}`}
                </span>
              </div>
              <div className="space-y-2">
                {BUILD_OPTIONS.exhausts.map(ex => (
                  <button
                    key={ex.name}
                    onClick={() => setSelectedExhaust(ex)}
                    className={`w-full text-left p-3 border rounded-sm flex justify-between items-center font-sans text-xs transition-colors ${
                      selectedExhaust.name === ex.name
                        ? 'border-brand-orange bg-brand-orange/5 text-white'
                        : 'border-white/10 hover:border-white/20 text-[#c4c7c7]'
                    }`}
                  >
                    <div>
                      <p className="font-mono uppercase tracking-wide text-white font-medium">{ex.name}</p>
                      <p className="text-[10px] text-[#c4c7c7] mt-0.5">{ex.specChange}</p>
                    </div>
                    {selectedExhaust.name === ex.name && <Check size={14} className="text-brand-orange" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Seat selections */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-display text-xs tracking-wider uppercase text-white flex items-center gap-2">
                  <span className="text-brand-orange font-bold font-mono">04.</span> ASSENTO ERGONÔMICO
                </h4>
                <span className="font-mono text-[10px] text-brand-orange">
                  {selectedSeat.price === 0 ? 'Fábrica' : `+ R$ ${selectedSeat.price.toLocaleString('pt-BR')}`}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {BUILD_OPTIONS.seats.map(seat => (
                  <button
                    key={seat.name}
                    onClick={() => setSelectedSeat(seat)}
                    className={`text-left p-3 border rounded-sm flex flex-col justify-between h-20 transition-colors ${
                      selectedSeat.name === seat.name
                        ? 'border-brand-orange bg-brand-orange/5 text-white'
                        : 'border-white/10 hover:border-white/20 text-[#c4c7c7]'
                    }`}
                  >
                    <span className="font-mono text-[9px] uppercase tracking-wide text-white block truncate">{seat.name.split(' (')[0]}</span>
                    <span className="text-[9px] text-[#c4c7c7] truncate">{seat.material}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Handlebar choices */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-display text-xs tracking-wider uppercase text-white flex items-center gap-2">
                  <span className="text-brand-orange font-bold font-mono">05.</span> GUIDÃO E ERGONOMIA
                </h4>
                <span className="font-mono text-[10px] text-brand-orange">
                  {selectedHandlebar.price === 0 ? 'Fábrica' : `+ R$ ${selectedHandlebar.price.toLocaleString('pt-BR')}`}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {BUILD_OPTIONS.handlebars.map(bar => (
                  <button
                    key={bar.name}
                    onClick={() => setSelectedHandlebar(bar)}
                    className={`text-left p-3 border rounded-sm flex flex-col justify-between h-20 transition-colors ${
                      selectedHandlebar.name === bar.name
                        ? 'border-brand-orange bg-brand-orange/5 text-white'
                        : 'border-white/10 hover:border-white/20 text-[#c4c7c7]'
                    }`}
                  >
                    <span className="font-mono text-[9px] uppercase tracking-wide text-white block truncate">{bar.name}</span>
                    <span className="text-[9px] text-[#c4c7c7] truncate leading-tight">{bar.description}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Total price and active controls */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <span className="block font-mono text-[10px] text-[#c4c7c7] tracking-widest uppercase">VALOR INTEGRAL</span>
                  <span className="font-display text-xl md:text-3xl text-white font-bold">R$ {totalPrice.toLocaleString('pt-BR')}</span>
                </div>
                <div className="text-right">
                  <span className="block font-sans text-[10px] text-[#c4c7c7]">Incluso Garantia Vitalícia</span>
                  <span className="font-mono text-[9px] text-brand-orange font-bold">Velocity Gold Warranty</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                {/* Save Build Button */}
                <button
                  onClick={handleSaveBuild}
                  className={`w-full py-4 px-2 font-mono text-xs uppercase tracking-widest border transition-all flex items-center justify-center gap-1.5 ${
                    saveSuccess 
                      ? 'border-green-500 bg-green-500/10 text-green-400 font-bold' 
                      : 'border-white/20 text-white hover:bg-white/5 active:scale-95'
                  }`}
                >
                  <Heart size={14} className={saveSuccess ? 'fill-current text-green-400' : 'text-current'} />
                  {saveSuccess ? 'SALVO NA GARAGEM' : 'SALVAR BUILD'}
                </button>

                {/* Add Custom Build to Cart */}
                <button
                  onClick={handleAddToCart}
                  className={`w-full py-4 px-2 font-mono text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-1.5 ${
                    cartSuccess
                      ? 'bg-green-500 text-black'
                      : 'bg-brand-orange text-black hover:brightness-110 orange-glow-btn'
                  }`}
                >
                  <ShoppingCart size={14} />
                  {cartSuccess ? 'ADICIONADO!' : 'ADICIONAR AO CARRINHO'}
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
