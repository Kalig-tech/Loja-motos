import React, { useState } from 'react';
import { ShieldCheck, Sparkles, Wrench, Flame, Award, Heart, Shield } from 'lucide-react';

export default function About() {
  const [activeHistoryIndex, setActiveHistoryIndex] = useState(0);

  const milestones = [
    {
      year: '2024',
      title: 'Fundação da Velocity Customs',
      desc: 'Iniciamos nossa jornada em um pequeno galpão industrial no Jardim Europa, São Paulo, movidos pela paixão por motores V-Twin e silhuetas clássicas Cafe Racer.',
    },
    {
      year: '2025',
      title: 'Prêmio de Melhor Customização Nacional',
      desc: 'Nossa icônica Bobber Black Phantom foi laureada com o prêmio máximo de engenharia e estética no Salão Duas Rodas, consagrando nossa marca no cenário nacional.',
    },
    {
      year: '2026',
      title: 'Ampliação do Atelier de Alta Cilindrada',
      desc: 'Inauguramos nossa ala dedicada ao desenvolvimento de componentes de fibra de carbono autoral e escapamentos titânio de fluxo direto moldados à mão.',
    }
  ];

  return (
    <section className="bg-[#0A0A0A] py-12 px-4 md:px-16 max-w-7xl mx-auto border-t border-white/5 space-y-16">
      
      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="font-mono text-xs text-brand-orange tracking-widest uppercase block">O MANIFESTO VELOCITY</span>
          <h2 className="font-display text-3xl md:text-5xl font-black uppercase leading-tight text-white">
            MAIS QUE MÁQUINAS.<br />
            ENTREGAMOS <span className="text-brand-orange text-glow italic">ALMA MECÂNICA</span>.
          </h2>
          <p className="font-sans text-sm text-[#c4c7c7] leading-relaxed">
            Na VELOCITY CUSTOMS, rejeitamos a linha de produção massificada. Acreditamos que cada motocicleta deve ser uma escultura cinética que ressoa com a pulsação do seu dono. Nossos artesãos trabalham metal, couro e carbono de forma cirúrgica para que cada curva e solda sejam impecáveis.
          </p>
          <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/10 font-mono text-center">
            <div>
              <span className="block text-2xl font-bold text-white">120+</span>
              <span className="text-[9px] text-[#c4c7c7] uppercase">PONTOS DE INSPEÇÃO</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-white">48h</span>
              <span className="text-[9px] text-[#c4c7c7] uppercase">TESTE DINAMÔMETRO</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-white">100%</span>
              <span className="text-[9px] text-[#c4c7c7] uppercase">MÃO DE OBRA MANUAL</span>
            </div>
          </div>
        </div>

        {/* Brand Engine Macro View */}
        <div className="relative group">
          <div className="absolute -inset-4 border border-brand-orange/20 scale-95 group-hover:scale-100 transition-transform duration-700 pointer-events-none rounded-sm"></div>
          <div className="aspect-[16/10] overflow-hidden rounded-sm bg-black border border-white/10">
            <img 
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-102" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcXMEljSkvyQ4loRFP_mb7feKuXpk4PCG2pBkGcTs3cxRh018MDkLKp0kPQZMAQ4dAClJm0mEQDJed6unHO0XAoG2OBhEvpA2Cq0JOi47Q1AdF1GCn_8iP9NgkmFQUmqp2zAhAUhSPrcodBbz9kayiowOKhaPhDqvzU4KRzvu9hbHp2zpVugi_Q-lKFiJhotC6z-UBmIbQpkNQcbux5no7ZvuU4lKmdBr6Be8k3Whs_aYHo1D1TP4WlA"
              alt="Intricate details of a custom motorcycle engine block"
            />
          </div>
        </div>
      </div>

      {/* History Timeline */}
      <div className="bg-[#141313] p-8 rounded-sm border border-white/10 space-y-8">
        <div className="text-center space-y-2">
          <span className="font-mono text-xs text-brand-orange tracking-widest uppercase">LINHA DO TEMPO</span>
          <h3 className="font-display text-lg uppercase text-white font-bold tracking-wider">NOSSA HISTÓRIA DE ARTESANATO</h3>
        </div>

        {/* Interactive milestones slider */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {milestones.map((ms, index) => (
            <div 
              key={ms.year}
              onClick={() => setActiveHistoryIndex(index)}
              className={`p-6 border rounded-sm cursor-pointer transition-all ${
                activeHistoryIndex === index
                  ? 'border-brand-orange bg-brand-orange/5 text-white shadow-md'
                  : 'border-white/10 hover:border-white/20 text-[#c4c7c7]'
              }`}
            >
              <span className={`font-display text-xl font-black block mb-2 ${
                activeHistoryIndex === index ? 'text-brand-orange' : 'text-[#c4c7c7]'
              }`}>{ms.year}</span>
              <h4 className="font-mono text-xs uppercase tracking-wide text-white font-bold mb-2">{ms.title}</h4>
              <p className="font-sans text-xs text-[#c4c7c7] leading-relaxed">{ms.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* The Pillars of Craftsmanship */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="font-mono text-xs text-brand-orange tracking-widest uppercase">DIFERENCIAIS PREMIUM</span>
          <h3 className="font-display text-lg uppercase text-white font-bold tracking-wider">NOSSOS TRÊS PILARES INABALÁVEIS</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-white/10 p-6 rounded-sm bg-[#141313] space-y-3">
            <div className="w-10 h-10 bg-brand-orange/10 border border-brand-orange rounded-full flex items-center justify-center text-brand-orange">
              <Award size={18} />
            </div>
            <h4 className="font-mono text-xs font-bold uppercase text-white tracking-wide">Design Certificado</h4>
            <p className="font-sans text-xs text-[#c4c7c7] leading-relaxed">
              Desenvolvemos geometrias exclusivas que equilibram centro de gravidade rebaixado com estabilidade rotacional, resultando em pilotagem intuitiva de alta performance.
            </p>
          </div>

          <div className="border border-white/10 p-6 rounded-sm bg-[#141313] space-y-3">
            <div className="w-10 h-10 bg-brand-orange/10 border border-brand-orange rounded-full flex items-center justify-center text-brand-orange">
              <Wrench size={18} />
            </div>
            <h4 className="font-mono text-xs font-bold uppercase text-white tracking-wide">Engenharia Sob Medida</h4>
            <p className="font-sans text-xs text-[#c4c7c7] leading-relaxed">
              Ajustamos manetes, semiguidões, recuo de pedaleiras e pré-carga de suspensão para as dimensões exatas de altura e peso do piloto, gerando sinergia ergonômica total.
            </p>
          </div>

          <div className="border border-white/10 p-6 rounded-sm bg-[#141313] space-y-3">
            <div className="w-10 h-10 bg-brand-orange/10 border border-brand-orange rounded-full flex items-center justify-center text-brand-orange">
              <Shield size={18} />
            </div>
            <h4 className="font-mono text-xs font-bold uppercase text-white tracking-wide">Garantia Vitalícia de Chassi</h4>
            <p className="font-sans text-xs text-[#c4c7c7] leading-relaxed">
              Nossos quadros tubulares de aço cromo-molibdênio recebem tratamento térmico ultra-preciso, contando com certificação de durabilidade vitalícia estipulada pela marca.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
