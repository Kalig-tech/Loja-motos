import React from 'react';
import { Calendar, Clock, MapPin, Wrench, Trash2, Ticket, Heart, ArrowRight, ExternalLink, CalendarX, Sparkles, ShoppingCart } from 'lucide-react';
import { Appointment, CustomBuild, CartItem } from '../types';
import { MOTORCYCLES } from '../data';

interface AppointmentsProps {
  appointments: Appointment[];
  savedBuilds: CustomBuild[];
  onRemoveAppointment: (id: string) => void;
  onRemoveBuild: (id: string) => void;
  onSelectCustomize: (bikeId: string) => void;
  onAddToCart: (item: CartItem) => void;
  onViewVoucher: (appointment: Appointment) => void;
}

export default function Appointments({
  appointments,
  savedBuilds,
  onRemoveAppointment,
  onRemoveBuild,
  onSelectCustomize,
  onAddToCart,
  onViewVoucher
}: AppointmentsProps) {
  
  const handleAddToCart = (build: CustomBuild) => {
    const baseBike = MOTORCYCLES.find(b => b.id === build.baseBikeId) || MOTORCYCLES[0];
    const details = `Cor: ${build.color.name}, Escape: ${build.exhaust.name}, Assento: ${build.seat.name}, Guidão: ${build.handlebar.name}`;
    const cartItem: CartItem = {
      id: 'CRT-BLD-' + Date.now(),
      name: build.name,
      details,
      price: build.totalPrice,
      image: baseBike.image,
      quantity: 1,
      type: 'custom_build'
    };
    onAddToCart(cartItem);
    alert('Customização adicionada ao carrinho!');
  };

  return (
    <section className="bg-[#0A0A0A] py-12 px-4 md:px-16 max-w-7xl mx-auto border-t border-white/5">
      <div className="mb-12 text-center md:text-left">
        <span className="font-mono text-xs text-brand-orange tracking-widest uppercase mb-2 block">CENTRAL DE RELACIONAMENTO</span>
        <h2 className="font-display text-3xl md:text-5xl tracking-tight uppercase">MINHA GARAGEM</h2>
        <p className="font-sans text-xs md:text-sm text-[#c4c7c7] mt-2 max-w-xl">
          Gerencie suas especificações customizadas, acompanhe agendamentos de consultorias de fábrica e reveja vouchers ativos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Custom Builds Storage (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <h3 className="font-display text-sm uppercase tracking-wider text-white flex items-center gap-2">
              <Heart size={16} className="text-brand-orange fill-current" />
              Minhas Customizações Salvas ({savedBuilds.length})
            </h3>
          </div>

          {savedBuilds.length === 0 ? (
            <div className="py-12 px-6 text-center border border-dashed border-white/10 rounded-sm bg-[#141313]/30 space-y-4">
              <p className="font-sans text-xs text-[#c4c7c7]">Você ainda não salvou nenhuma customização de moto.</p>
              <button 
                onClick={() => onSelectCustomize(MOTORCYCLES[0].id)}
                className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-white hover:border-brand-orange hover:text-brand-orange px-4 py-2 font-mono text-[10px] tracking-widest uppercase rounded-sm transition-all"
              >
                <Wrench size={12} />
                Entrar no Atelier
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedBuilds.map(build => {
                const baseBike = MOTORCYCLES.find(b => b.id === build.baseBikeId) || MOTORCYCLES[0];
                return (
                  <div key={build.id} className="bg-[#141313] border border-white/10 rounded-sm p-5 space-y-4 flex flex-col justify-between hover:border-[#c4c7c7] transition-all group">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="block font-mono text-[8px] text-brand-orange tracking-widest uppercase">CUSTOM MODEL</span>
                          <h4 className="font-display text-xs uppercase text-white truncate max-w-[180px]">{build.name}</h4>
                        </div>
                        <button
                          onClick={() => onRemoveBuild(build.id)}
                          className="p-1.5 text-white/40 hover:text-red-400 hover:bg-white/5 rounded-sm transition-colors"
                          title="Remover Build"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      {/* Micro Specs List */}
                      <div className="bg-black/40 p-3 rounded-sm space-y-1 font-mono text-[9px] text-[#c4c7c7]">
                        <div className="flex justify-between">
                          <span className="text-[#c4c7c7]/60">COR</span>
                          <span className="text-white font-medium truncate max-w-[120px]">{build.color.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#c4c7c7]/60">SISTEMA ESCAPE</span>
                          <span className="text-white font-medium truncate max-w-[120px]">{build.exhaust.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#c4c7c7]/60">ASSENTO</span>
                          <span className="text-white font-medium truncate max-w-[120px]">{build.seat.name.split(' (')[0]}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#c4c7c7]/60">DIREÇÃO</span>
                          <span className="text-white font-medium truncate max-w-[120px]">{build.handlebar.name}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/5 space-y-3">
                      <div className="flex justify-between items-end">
                        <div>
                          <span className="block font-mono text-[8px] text-[#c4c7c7]">VALOR TOTAL</span>
                          <span className="font-display text-sm text-white font-bold">R$ {build.totalPrice.toLocaleString('pt-BR')}</span>
                        </div>
                        <span className="font-mono text-[8px] text-[#c4c7c7]">{build.dateCreated}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {/* Load in Configurator */}
                        <button
                          onClick={() => onSelectCustomize(build.baseBikeId)}
                          className="py-2 text-center font-mono text-[9px] tracking-widest text-[#e5e2e1] border border-white/10 hover:border-white/30 rounded-sm uppercase transition-colors"
                        >
                          Carregar
                        </button>
                        {/* Add to Cart */}
                        <button
                          onClick={() => handleAddToCart(build)}
                          className="py-2 bg-brand-orange text-black font-mono text-[9px] font-bold tracking-widest rounded-sm uppercase hover:brightness-110 flex items-center justify-center gap-1 transition-colors"
                        >
                          <ShoppingCart size={10} />
                          Comprar
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Active Consultations/Visits (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <h3 className="font-display text-sm uppercase tracking-wider text-white flex items-center gap-2">
              <Calendar size={16} className="text-brand-orange" />
              Consultas Showroom ({appointments.length})
            </h3>
          </div>

          {appointments.length === 0 ? (
            <div className="py-12 px-6 text-center border border-dashed border-white/10 rounded-sm bg-[#141313]/30 space-y-4">
              <p className="font-sans text-xs text-[#c4c7c7]">Nenhum agendamento ativo registrado.</p>
              <p className="font-sans text-[11px] text-[#c4c7c7]/70 leading-relaxed">Agende uma conversa técnica com um especialista de fábrica para analisar motorização, chassi e customização.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map(app => (
                <div key={app.id} className="bg-[#141313] border-l-2 border-brand-orange border-y border-r border-white/10 p-5 rounded-sm space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[8px] text-brand-orange font-bold uppercase tracking-wider">{app.id}</span>
                      <h4 className="font-display text-xs uppercase text-white mt-0.5">{app.bikeName}</h4>
                    </div>
                    <button
                      onClick={() => onRemoveAppointment(app.id)}
                      className="p-1 text-white/40 hover:text-red-400 hover:bg-white/5 rounded-sm transition-colors"
                      title="Cancelar Consulta"
                    >
                      <CalendarX size={14} />
                    </button>
                  </div>

                  {/* Date & Location */}
                  <div className="grid grid-cols-2 gap-3 bg-black/30 p-3 rounded-sm font-mono text-[9px] text-white">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={12} className="text-brand-orange" />
                      <div>
                        <span className="block text-[8px] text-[#c4c7c7]/60">DATA</span>
                        <span>{new Date(app.date + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} className="text-brand-orange" />
                      <div>
                        <span className="block text-[8px] text-[#c4c7c7]/60">HORÁRIO</span>
                        <span>{app.time}</span>
                      </div>
                    </div>
                  </div>

                  {/* Customer info */}
                  <div className="font-sans text-[11px] text-[#c4c7c7] space-y-1">
                    <p><strong className="text-white font-mono text-[10px]">Titular:</strong> {app.customerName}</p>
                    <p><strong className="text-white font-mono text-[10px]">Contato:</strong> {app.customerPhone} | {app.customerEmail}</p>
                    {app.notes && <p className="italic text-white/60 text-[10px]">"{app.notes}"</p>}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-white/5 flex justify-between items-center">
                    <div className="flex items-center gap-1 font-mono text-[9px] text-green-400 font-bold">
                      <Sparkles size={10} className="animate-pulse" />
                      CONFIRMADO
                    </div>
                    
                    <button
                      onClick={() => onViewVoucher(app)}
                      className="flex items-center gap-1 font-mono text-[9px] tracking-widest text-brand-orange hover:underline uppercase"
                    >
                      <Ticket size={11} />
                      Ver Voucher
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
