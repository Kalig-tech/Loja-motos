import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, ShieldCheck, Flame, ChevronRight, CheckCircle2, Ticket, Printer } from 'lucide-react';
import { CartItem } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, q: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartModal({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartModalProps) {
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1); // 1: cart, 2: processing logs, 3: completed invoice
  const [logIndex, setLogIndex] = useState(0);
  const [orderId, setOrderId] = useState('');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');

  if (!isOpen) return null;

  const totalValue = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const processingLogs = [
    'Estabelecendo conexão segura com gateway de pagamento...',
    'Validando limite de transação premium autorizada...',
    'Consultando disponibilidade física de chassi em São Paulo...',
    'Alocando motor de alta cilindrada na linha de montagem...',
    'Vinculando ordens de customização de atelier ao número de série...',
    'Gerando ordem de produção certificada VELOCITY CUSTOMS...',
    'Finalizando homologação fiscal e financeira...'
  ];

  const handleStartCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!name || !email || !cpf) {
      alert('Preencha os campos obrigatórios para o faturamento.');
      return;
    }

    setCheckoutStep(2);
    setOrderId('VC-ORDER-' + Math.floor(100000 + Math.random() * 900000));
    setLogIndex(0);

    // Simulate mechanical production line console logs sequentially
    const interval = setInterval(() => {
      setLogIndex(prev => {
        if (prev >= processingLogs.length - 1) {
          clearInterval(interval);
          setCheckoutStep(3);
          return prev;
        }
        return prev + 1;
      });
    }, 900);
  };

  const handleCloseAndReset = () => {
    if (checkoutStep === 3) {
      onClearCart();
    }
    setCheckoutStep(1);
    setLogIndex(0);
    setName('');
    setEmail('');
    setCpf('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/85 backdrop-blur-sm animate-fade-in">
      {/* Drawer box */}
      <div className="w-full max-w-lg h-full bg-[#141313] border-l border-white/10 flex flex-col justify-between">
        
        {/* Drawer Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-[#0A0A0A]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-brand-orange" size={18} />
            <h3 className="font-display text-sm uppercase tracking-wider text-white">
              {checkoutStep === 1 && `Carrinho de Compras (${cart.length})`}
              {checkoutStep === 2 && 'Processamento de Faturamento'}
              {checkoutStep === 3 && 'Faturamento Aprovado'}
            </h3>
          </div>
          <button 
            onClick={handleCloseAndReset}
            className="p-1 text-[#c4c7c7] hover:text-white transition-colors hover:bg-white/5 rounded-sm"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {checkoutStep === 1 && (
            <>
              {cart.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <div className="text-[#c4c7c7]/30 flex justify-center">
                    <ShoppingBag size={48} />
                  </div>
                  <p className="font-sans text-xs text-[#c4c7c7]">Seu carrinho está vazio neste momento.</p>
                  <p className="font-sans text-[11px] text-[#c4c7c7]/60">Navegue pelo showroom ou monte uma build customizada para adicionar aqui.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="bg-[#0E0E0E] border border-white/5 p-4 rounded-sm flex gap-4">
                      {/* Thumbnail image */}
                      <div className="w-20 h-16 bg-[#141313] rounded-sm overflow-hidden shrink-0 flex items-center justify-center border border-white/5">
                        <img src={item.image} alt={item.name} className="object-contain max-h-full max-w-full" />
                      </div>

                      {/* Info & Quantity controls */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <div className="min-w-0">
                            <h4 className="font-display text-xs uppercase text-white truncate">{item.name}</h4>
                            <p className="font-sans text-[10px] text-[#c4c7c7] line-clamp-1 mt-0.5">{item.details}</p>
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1 text-white/40 hover:text-red-400 transition-colors"
                            title="Remover"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                        <div className="flex justify-between items-end pt-2">
                          {/* Quantity selector */}
                          <div className="flex items-center border border-white/10 rounded-sm overflow-hidden bg-[#141313] font-mono text-[10px]">
                            <button
                              onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="px-2 py-0.5 text-[#c4c7c7] hover:text-white hover:bg-white/5"
                            >
                              -
                            </button>
                            <span className="px-2.5 text-white font-bold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-[#c4c7c7] hover:text-white hover:bg-white/5"
                            >
                              +
                            </button>
                          </div>

                          {/* Price */}
                          <span className="font-mono text-xs text-brand-orange font-bold">
                            R$ {(item.price * item.quantity).toLocaleString('pt-BR')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Checkout credentials form */}
                  <form onSubmit={handleStartCheckout} className="pt-6 border-t border-white/10 space-y-4">
                    <h4 className="font-display text-xs uppercase tracking-wider text-brand-orange">Informações de Faturamento</h4>
                    
                    <div className="space-y-2">
                      <label className="block font-mono text-[9px] tracking-widest text-[#c4c7c7] uppercase">Nome para Emissão de Nota *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Marcus Vinícius de Souza"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-xs rounded-sm px-3 py-2.5 focus:border-brand-orange outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <label className="block font-mono text-[9px] tracking-widest text-[#c4c7c7] uppercase">E-mail *</label>
                        <input
                          type="email"
                          required
                          placeholder="seu@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-xs rounded-sm px-3 py-2.5 focus:border-brand-orange outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block font-mono text-[9px] tracking-widest text-[#c4c7c7] uppercase">CPF Faturamento *</label>
                        <input
                          type="text"
                          required
                          placeholder="000.000.000-00"
                          value={cpf}
                          onChange={(e) => setCpf(e.target.value)}
                          className="w-full bg-[#0E0E0E] border border-white/10 text-white font-sans text-xs rounded-sm px-3 py-2.5 focus:border-brand-orange outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Submit Section */}
                    <div className="bg-[#0E0E0E] border border-white/5 p-4 rounded-sm space-y-2.5">
                      <div className="flex justify-between items-end">
                        <span className="font-sans text-xs text-[#c4c7c7]">Total Estimado</span>
                        <span className="font-display text-lg text-white font-bold">R$ {totalValue.toLocaleString('pt-BR')}</span>
                      </div>
                      <p className="font-sans text-[10px] text-[#c4c7c7]/70 leading-normal">Faturamento sujeito a análise de crédito sob regulação do Banco Central do Brasil.</p>
                      
                      <button
                        type="submit"
                        className="w-full bg-brand-orange text-black font-mono text-xs font-bold py-3.5 uppercase tracking-widest rounded-sm hover:brightness-110 transition-colors flex items-center justify-center gap-1 mt-2"
                      >
                        Proceder para Faturamento
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </>
          )}

          {checkoutStep === 2 && (
            <div className="py-12 flex flex-col justify-center items-center h-full space-y-8">
              {/* Spinner */}
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-white/5"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-brand-orange border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
              </div>

              {/* Console log outputs */}
              <div className="w-full bg-black rounded-sm p-4 border border-white/10 font-mono text-[10px] space-y-2 h-44 overflow-y-auto leading-relaxed">
                <span className="text-green-400 block">{">>> INICIANDO CONEXÃO CERTIFICADA SEGURA"}</span>
                <span className="text-[#c4c7c7] block">SISTEMA: Velocity Customs Core API v4.2</span>
                <span className="text-white/60 block">{`SESSÃO_ID: ${Math.random().toString(36).substr(2, 9).toUpperCase()}`}</span>
                
                {processingLogs.slice(0, logIndex + 1).map((log, i) => (
                  <span key={i} className="text-brand-orange block">✔ {log}</span>
                ))}
              </div>

              <div className="text-center space-y-1">
                <p className="font-sans text-xs text-white uppercase font-bold tracking-wider animate-pulse">Homologando Faturamento...</p>
                <p className="font-sans text-[10px] text-[#c4c7c7]">Não feche esta gaveta, a transação está sendo assinada.</p>
              </div>
            </div>
          )}

          {checkoutStep === 3 && (
            <div className="space-y-6">
              <div className="flex flex-col items-center text-center space-y-2 py-4">
                <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center text-green-400 animate-bounce">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="font-display text-md uppercase tracking-wider text-white">Pedido Faturado com Sucesso!</h4>
                <p className="text-[#c4c7c7] text-xs max-w-sm">
                  Sua ordem de faturamento foi registrada e nossa equipe comercial entrará em contato nas próximas 2 horas para formalizar o contrato de entrega.
                </p>
              </div>

              {/* Digital Invoice Voucher */}
              <div className="border border-white/10 bg-[#0E0E0E] p-5 rounded-sm space-y-4 font-mono text-[11px] text-white">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#c4c7c7]">NÚMERO ORDEM</span>
                  <span className="font-bold text-white">{orderId}</span>
                </div>

                <div className="space-y-2">
                  <span className="text-brand-orange uppercase text-[9px] font-bold tracking-widest block">ITENS COMPRADOS</span>
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between">
                      <span className="text-[#c4c7c7] truncate max-w-[220px]">{item.quantity}x {item.name}</span>
                      <span>R$ {(item.price * item.quantity).toLocaleString('pt-BR')}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1 pt-2 border-t border-white/5 font-sans text-xs text-[#c4c7c7]">
                  <p><strong className="font-mono text-[10px] text-white">TITULAR NOTA:</strong> {name}</p>
                  <p><strong className="font-mono text-[10px] text-white">E-MAIL:</strong> {email}</p>
                  <p><strong className="font-mono text-[10px] text-white">CPF:</strong> {cpf}</p>
                </div>

                <div className="flex justify-between pt-3 border-t border-white/10 font-mono text-xs">
                  <span className="text-white font-bold">TOTAL PAGO</span>
                  <span className="text-brand-orange font-bold">R$ {totalValue.toLocaleString('pt-BR')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 justify-center pt-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 border border-white/20 text-[#e5e2e1] px-4 py-2 font-mono text-[10px] uppercase tracking-widest rounded-sm hover:bg-white/5 transition-all"
                >
                  <Printer size={12} />
                  Imprimir Comprovante
                </button>
                <button
                  onClick={handleCloseAndReset}
                  className="bg-brand-orange text-black px-6 py-2 font-mono text-[10px] font-bold uppercase tracking-widest rounded-sm hover:brightness-110 transition-all"
                >
                  Fechar Gaveta
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Drawer Footer (Only on Step 1) */}
        {checkoutStep === 1 && cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#0A0A0A] space-y-4">
            <div className="flex items-start gap-2.5 text-[#c4c7c7] text-[10px]">
              <ShieldCheck size={16} className="text-brand-orange shrink-0 mt-0.5" />
              <p className="leading-normal">
                Suas transações são protegidas por criptografia ponta a ponta SHA-256 e asseguradas pela garantia exclusiva da marca de 2 anos de suporte mecânico integral.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
