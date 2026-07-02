import React, { useState } from 'react';
import { X, Calendar, Clock, Sparkles, CheckCircle2, Ticket, Printer, Phone, Mail, User as UserIcon } from 'lucide-react';
import { Motorcycle, Appointment } from '../types';
import { MOTORCYCLES } from '../data';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedBikeId?: string;
  onAddAppointment: (appointment: Appointment) => void;
}

export default function ConsultationModal({ isOpen, onClose, selectedBikeId, onAddAppointment }: ConsultationModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [bikeId, setBikeId] = useState(selectedBikeId || MOTORCYCLES[0].id);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('14:00');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const targetBike = MOTORCYCLES.find(b => b.id === bikeId) || MOTORCYCLES[0];
    const newAppointment: Appointment = {
      id: 'VC-' + Math.floor(100000 + Math.random() * 900000),
      bikeId,
      bikeName: targetBike.name,
      date,
      time,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      notes,
      status: 'Confirmada',
    };

    onAddAppointment(newAppointment);
    setConfirmedBooking(newAppointment);
    setStep(2);
  };

  const handleReset = () => {
    setStep(1);
    setDate('');
    setTime('14:00');
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setConfirmedBooking(null);
    onClose();
  };

  const selectedBikeObj = MOTORCYCLES.find(b => b.id === bikeId) || MOTORCYCLES[0];

  const availableHours = ['09:00', '10:30', '13:00', '14:30', '16:00', '17:30', '19:00'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#141313] border border-white/10 rounded-sm overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-[#0A0A0A]">
          <div className="flex items-center gap-2">
            <Ticket className="text-brand-orange" size={20} />
            <h3 className="font-display text-md uppercase tracking-wide text-white">
              {step === 1 ? 'Agendar Consultoria Técnica' : 'Voucher Confirmado'}
            </h3>
          </div>
          <button 
            onClick={handleReset}
            className="p-1 text-[#c4c7c7] hover:text-white transition-colors hover:bg-white/5 rounded-sm"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="font-sans text-xs text-[#c4c7c7] leading-relaxed">
                Nossas consultorias fornecem uma análise detalhada com um mestre mecânico da VELOCITY CUSTOMS. Discutiremos ajustes de cockpit, mapeamento de motor, opções de chassi e orçamentos para customização exclusiva.
              </p>

              {/* Step Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Bike Select */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] tracking-widest text-[#c4c7c7] uppercase">Máquina de Interesse</label>
                  <select
                    value={bikeId}
                    onChange={(e) => setBikeId(e.target.value)}
                    className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-sm rounded-sm px-3 py-2 focus:border-brand-orange outline-none transition-colors"
                  >
                    {MOTORCYCLES.map(b => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                {/* Date select */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] tracking-widest text-[#c4c7c7] uppercase">Data da Visita</label>
                  <input
                    type="date"
                    required
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-sm rounded-sm px-3 py-2 focus:border-brand-orange outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Time Selector */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] tracking-widest text-[#c4c7c7] uppercase">Horários Disponíveis</label>
                <div className="grid grid-cols-4 gap-2">
                  {availableHours.map(h => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setTime(h)}
                      className={`py-2 px-1 text-center font-mono text-xs rounded-sm border transition-all ${
                        time === h
                          ? 'border-brand-orange bg-brand-orange/10 text-brand-orange font-bold'
                          : 'border-white/10 hover:border-white/30 text-white'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              {/* Customer details */}
              <div className="space-y-4 pt-2 border-t border-white/10">
                <h4 className="font-display text-xs uppercase tracking-wider text-brand-orange">Dados do Proprietário</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] tracking-widest text-[#c4c7c7] uppercase">Nome Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Marcus Vinícius"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-sm rounded-sm px-3 py-2 focus:border-brand-orange outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] tracking-widest text-[#c4c7c7] uppercase">E-mail de Contato *</label>
                    <input
                      type="email"
                      required
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-sm rounded-sm px-3 py-2 focus:border-brand-orange outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] tracking-widest text-[#c4c7c7] uppercase">Telefone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-sm rounded-sm px-3 py-2 focus:border-brand-orange outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] tracking-widest text-[#c4c7c7] uppercase">Ajustes / Notas Adicionais</label>
                    <input
                      type="text"
                      placeholder="Ex: Altura do guidão, ronco esportivo..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-sm rounded-sm px-3 py-2 focus:border-brand-orange outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Actions */}
              <div className="pt-4 flex justify-end gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-white/70 hover:text-white transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-brand-orange text-black px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:brightness-110 orange-glow-btn transition-all"
                >
                  Confirmar Agendamento
                </button>
              </div>
            </form>
          ) : (
            // Confirmation Ticket Step
            <div className="space-y-6 py-4">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-brand-orange/20 border border-brand-orange flex items-center justify-center text-brand-orange animate-bounce">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="font-display text-lg uppercase tracking-wider text-white">Sua jornada está agendada!</h4>
                <p className="text-[#c4c7c7] text-xs max-w-md">
                  Seu passaporte para a liberdade foi carimbado. Apresente este voucher no showroom da VELOCITY CUSTOMS em São Paulo no dia do atendimento.
                </p>
              </div>

              {/* Styled Voucher Ticket */}
              <div className="relative border-2 border-dashed border-brand-orange/40 bg-[#0E0E0E] rounded-md p-6 overflow-hidden">
                {/* Edge Notch left */}
                <div className="absolute top-1/2 -left-4 w-8 h-8 rounded-full bg-[#141313] border-r-2 border-dashed border-brand-orange/40 -translate-y-1/2"></div>
                {/* Edge Notch right */}
                <div className="absolute top-1/2 -right-4 w-8 h-8 rounded-full bg-[#141313] border-l-2 border-dashed border-brand-orange/40 -translate-y-1/2"></div>

                <div className="flex flex-col md:flex-row justify-between gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase">CONVERTED VEHICLE</span>
                      <span className="font-display text-md font-bold uppercase text-white">{confirmedBooking?.bikeName}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase">CLIENTE</span>
                        <span className="font-sans text-xs font-medium text-white">{confirmedBooking?.customerName}</span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase">TELEFONE</span>
                        <span className="font-sans text-xs font-medium text-white">{confirmedBooking?.customerPhone}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-brand-orange" />
                        <div>
                          <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase">DATA</span>
                          <span className="font-sans text-xs font-medium text-white">
                            {confirmedBooking && new Date(confirmedBooking.date + 'T00:00:00').toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={14} className="text-brand-orange" />
                        <div>
                          <span className="block font-mono text-[9px] text-[#c4c7c7] tracking-widest uppercase">HORÁRIO</span>
                          <span className="font-sans text-xs font-medium text-white">{confirmedBooking?.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Serial Column */}
                  <div className="flex flex-col justify-between items-start md:items-end border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 text-left md:text-right">
                    <div>
                      <span className="block font-mono text-[9px] text-brand-orange tracking-widest uppercase">RESERVA ID</span>
                      <span className="font-mono text-sm font-bold text-white tracking-wider">{confirmedBooking?.id}</span>
                    </div>

                    <div className="mt-4 md:mt-0 space-y-1">
                      <span className="block font-mono text-[8px] text-[#c4c7c7] tracking-widest uppercase">LOCALIZAÇÃO</span>
                      <p className="font-sans text-[10px] text-white">Av. Europa, 1200 — Jardim Europa</p>
                      <p className="font-sans text-[9px] text-[#c4c7c7]">São Paulo - SP, Brasil</p>
                    </div>

                    <div className="w-full mt-4 flex items-center md:justify-end gap-1 font-mono text-[10px] text-white bg-white/5 py-1 px-2.5 rounded-sm">
                      <Sparkles size={11} className="text-brand-orange animate-pulse" />
                      Showroom Autorizado
                    </div>
                  </div>
                </div>
              </div>

              {/* Voucher Action Buttons */}
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 border border-white/20 text-[#e5e2e1] px-5 py-2.5 font-mono text-xs uppercase tracking-widest rounded-sm hover:bg-white/5 transition-all"
                >
                  <Printer size={14} />
                  Imprimir Voucher
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-brand-orange text-black px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:brightness-110 transition-all"
                >
                  Concluir e Voltar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
