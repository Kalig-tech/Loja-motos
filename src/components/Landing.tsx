import React, { useState } from 'react';
import { ArrowRight, Flame, ShieldCheck, Mail, Sparkles, MessageSquare, Compass, Wrench, Shield, Check } from 'lucide-react';
import { TESTIMONIALS } from '../data';

interface LandingProps {
  onExplore: () => void;
  onCustomize: () => void;
  onBookConsultation: () => void;
}

export default function Landing({ onExplore, onCustomize, onBookConsultation }: LandingProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="space-y-0 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-start overflow-hidden bg-black">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent z-10"></div>
          <div 
            className="w-full h-full bg-cover bg-center brightness-[0.8] saturate-[1.1]"
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBjWTwfMn3V84j0ME6Jnu6dY3BcbV7Pam6zCNemNGJy7duLYAk9vUIjjYSm0xhNLhfxAtMz19SdeYBYxDgH2Zfn6Aasg9NCiRhZYLMlFoPNuMOKhBsW3w5veasb8qQERCliGBBEx5wGRdX-Tv_LzEs1nZXxSzMca7KlXhapDFXObVgEYam_85JX4sfj803Yvat7SI8O0q8L52Gi8DLHIkDTHcm6f66DKkuAydkDsFWVqAhLvYrtnFQyUQ')` 
            }}
          ></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 px-4 md:px-16 max-w-7xl mx-auto w-full pt-16">
          <div className="max-w-2xl space-y-6">
            <span className="font-mono text-xs text-brand-orange tracking-[0.25em] block uppercase animate-pulse">
              EST. 2024 — SÃO PAULO
            </span>
            <h1 className="font-display text-4xl md:text-7xl font-extrabold leading-none uppercase tracking-tighter text-white">
              LIBERDADE SOB<br />
              <span className="text-glow italic text-brand-orange font-black">DUAS RODAS</span>
            </h1>
            <p className="font-sans text-sm md:text-lg text-[#c4c7c7] leading-relaxed max-w-xl">
              Engenharia de precisão encontra a alma mecânica. Curadoria exclusiva de máquinas customizadas para quem não aceita o comum.
            </p>
            
            {/* Primary Action Row */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={onExplore}
                className="bg-brand-orange text-black px-8 py-4 font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-95 transition-all orange-glow-btn"
              >
                Explorar Inventário
              </button>
              <button 
                onClick={onCustomize}
                className="border border-accent-chrome text-white px-8 py-4 font-mono text-xs uppercase tracking-widest rounded-sm hover:bg-white/5 active:scale-95 transition-all"
              >
                Customizações
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#c4c7c7]">SCROLL</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-accent-chrome to-transparent"></div>
        </div>
      </section>

      {/* 2. INTRO SECTION ("Nossa Essência") */}
      <section className="py-24 px-4 md:px-16 max-w-7xl mx-auto border-t border-white/5 bg-[#0A0A0A]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6">
            <span className="font-mono text-xs text-brand-orange tracking-widest uppercase block">Nossa Essência</span>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight text-white">
              ARTESANATO MECÂNICO <br />EM ESTADO PURO
            </h2>
            <p className="font-sans text-sm md:text-base text-[#c4c7c7] leading-relaxed">
              Na VELOCITY CUSTOMS, não apenas vendemos motos; entregamos extensões da personalidade de seus proprietários. Cada peça em nosso inventário passa por uma inspeção de 120 pontos, focando em estética industrial e performance inabalável.
            </p>
            
            {/* Trust highlights */}
            <div className="grid grid-cols-2 gap-8 border-l border-brand-orange/30 pl-8 mt-12">
              <div>
                <span className="font-display text-3xl md:text-4xl block text-brand-orange font-bold">15+</span>
                <span className="font-mono text-[10px] text-[#c4c7c7] uppercase tracking-wider block mt-1">Projetos Premiados</span>
              </div>
              <div>
                <span className="font-display text-3xl md:text-4xl block text-brand-orange font-bold">100%</span>
                <span className="font-mono text-[10px] text-[#c4c7c7] uppercase tracking-wider block mt-1">Componentes Premium</span>
              </div>
            </div>
          </div>

          {/* Luxury Macro Photograph Frame */}
          <div className="relative group">
            <div className="absolute -inset-4 border border-brand-orange/20 scale-95 group-hover:scale-100 transition-transform duration-700 pointer-events-none rounded-sm"></div>
            <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#141313] border border-white/10">
              <img 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcXMEljSkvyQ4loRFP_mb7feKuXpk4PCG2pBkGcTs3cxRh018MDkLKp0kPQZMAQ4dAClJm0mEQDJed6unHO0XAoG2OBhEvpA2Cq0JOi47Q1AdF1GCn_8iP9NgkmFQUmqp2zAhAUhSPrcodBbz9kayiowOKhaPhDqvzU4KRzvu9hbHp2zpVugi_Q-lKFiJhotC6z-UBmIbQpkNQcbux5no7ZvuU4lKmdBr6Be8k3Whs_aYHo1D1TP4WlA"
                alt="Motorcycle Engine Macro Close-up"
              />
            </div>
            {/* Visual float badge */}
            <div className="absolute bottom-4 left-4 bg-black/80 border border-white/10 p-3 rounded-sm text-left flex gap-2 items-center font-mono text-[9px] text-white">
              <Sparkles size={12} className="text-brand-orange animate-pulse" />
              Inspeção Certificada de 120 Pontos
            </div>
          </div>

        </div>
      </section>

      {/* 3. HIGHLIGHTS SECTION (Bento Grid layout) */}
      <section className="bg-[#0E0E0E] py-24 border-t border-b border-white/5">
        <div className="px-4 md:px-16 max-w-7xl mx-auto">
          
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="font-display text-2xl md:text-4xl font-extrabold tracking-tight uppercase text-white">DESTAQUES DA SEMANA</h2>
              <p className="font-sans text-xs md:text-sm text-[#c4c7c7] mt-2">Máquinas autorais prontas para redefinir o asfalto.</p>
            </div>
            <button 
              onClick={onExplore}
              className="font-mono text-xs text-brand-orange hover:underline decoration-2 underline-offset-8 uppercase tracking-widest font-bold"
            >
              Ver Tudo
            </button>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Feature 1: Large Left Bobber */}
            <div 
              onClick={onExplore}
              className="md:col-span-8 group cursor-pointer overflow-hidden border border-white/10 hover:border-accent-chrome bg-black relative aspect-[16/9] rounded-sm transition-all duration-300"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwWc7jLhtV60MlEO9YSWbez3x_1ZHWPTOQi1Ed5Gey0zt3GIoIHYww8GrISn6mvo0hc9RfoYTAWaxnF7I1PJEcOy3f0XK5feqiDljoTItDs5CfDccDu0Enazc99BcPmWffoQ2bV7vywinrq0J8MO8sKdinn-5Woql2VOIPjPCc0OcnAtJWGg7Z7Ml28G2WPh2p8ItTwTSFEStA5abWknbSu5Cb4SLQm5yJDsSvUIF6a-KrfKdz-1qfog"
                alt="Bobber Custom 1200cc Profile"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-85"></div>
              
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                <span className="font-mono text-xs text-brand-orange tracking-widest font-bold uppercase block">01. BLACK PHANTOM</span>
                <h3 className="font-display text-md md:text-xl text-white font-bold mt-2 uppercase">BOBBER CUSTOM 1200CC</h3>
                
                {/* Specs telemetry showing on card hover */}
                <div className="mt-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0">
                  <span className="font-mono text-[9px] bg-white/10 border border-white/5 text-white px-3 py-1 uppercase font-bold">TORQUE: 110NM</span>
                  <span className="font-mono text-[9px] bg-white/10 border border-white/5 text-white px-3 py-1 uppercase font-bold">CHASSI: TUBULAR STEEL</span>
                </div>
              </div>
            </div>

            {/* Feature 2: Tall Right Cafe Racer */}
            <div 
              onClick={onExplore}
              className="md:col-span-4 group cursor-pointer overflow-hidden border border-white/10 hover:border-accent-chrome bg-black relative aspect-[4/5] md:aspect-auto rounded-sm transition-all duration-300"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDljKM9sFFa7SHtFn6nWc8UTHQPLMnvTmZGZiyW6W1g503DZHaJMvRSfc-ETWFmw_JVIbWXJDUEY5LFqGwKtjiQ54czVZdF4xrsHX7uT0cV0pFISnJrB-eilfvjd0q-yXwjuZSKGyI5Pt6snglqg6Vd70ADp4GkYrmvnreCWcbo0I1nLeEHhxdilK6Glvhq4M4PFdb6OnfIHlFqLtcCMXfun-U7VgiXVQlm3N3dxRWqQNSps-ocdFToTA"
                alt="Cafe Racer Mk.III Front Angle"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-85"></div>
              
              <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <span className="font-mono text-xs text-brand-orange tracking-widest font-bold uppercase block">02. RAW STEEL</span>
                <h3 className="font-display text-md md:text-xl text-white font-bold mt-2 uppercase">CAFE RACER MK.III</h3>
              </div>
            </div>

            {/* Feature 3: Panoramic Wide Bottom Cruiser */}
            <div 
              onClick={onExplore}
              className="md:col-span-12 group cursor-pointer overflow-hidden border border-white/10 hover:border-accent-chrome bg-black relative h-80 rounded-sm transition-all duration-300"
            >
              <img 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxnpFlPxC7pXRZOB6M80Dsc6dEO9O8biBFauTAC9tXD1mZ9cxxGElC3ebLnwYrwDtnnK50skF9Q8YvHZ2lVRkcbu3pk49uXOqaxE-CLAQuC51qyNQUHVZv8mLIvtl5IVxtCt-E5oCDeBpDAKRm1s7QJG3Fe0wU6GE9VRVwWTCaBSrHHHfreEAvK769ZHYXbfe8AnRDDMrNdXP6kO5qdUPTRQIQJx01wmfthPd2ZqMh1UxBoFGnuGFb6g"
                alt="V-Twin Cruiser Desert Road Twilight"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
              
              <div className="absolute bottom-0 left-0 p-6 md:p-8 flex justify-between items-end w-full">
                <div>
                  <span className="font-mono text-xs text-brand-orange tracking-widest font-bold uppercase block">03. MIDNIGHT CRUISER</span>
                  <h3 className="font-display text-md md:text-xl text-white font-bold mt-2 uppercase">V-TWIN SPECIAL EDITION</h3>
                </div>
                <button className="bg-white text-black h-12 w-12 flex items-center justify-center rounded-full hover:bg-brand-orange hover:text-white transition-colors group-hover:scale-110 transform duration-300 shadow-md">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS SECTION ("VOZES DA ESTRADA") */}
      <section className="py-24 px-4 md:px-16 max-w-7xl mx-auto bg-[#0A0A0A]">
        <div className="text-center mb-16 space-y-2">
          <span className="font-mono text-xs text-[#c4c7c7] uppercase tracking-[0.25em]">Testemunhos</span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight uppercase text-white">VOZES DA ESTRADA</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((test, index) => (
            <div 
              key={index}
              className="bg-[#141313] p-8 rounded-sm border-l-2 border-brand-orange border-y border-r border-white/5 relative flex flex-col justify-between h-64 hover:border-brand-orange/40 transition-colors"
            >
              <p className="font-sans text-sm italic text-[#c4c7c7] leading-relaxed relative z-10">
                "{test.quote}"
              </p>
              
              <div className="pt-6 mt-6 border-t border-white/5">
                <p className="font-mono text-xs font-bold text-white tracking-widest uppercase">{test.author}</p>
                <p className="font-mono text-[9px] text-[#c4c7c7] uppercase mt-0.5 tracking-wider">{test.city}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA SECTION & NEWSLETTER */}
      <section className="relative py-32 flex items-center justify-center overflow-hidden bg-black text-center">
        {/* Twilight Highway Trails Backdrop */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-cover bg-center brightness-[0.2]" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdDTfmaMDK6sw-v0TWOvuXlWtDistf4XTL0TDtv31bSF2K76jZzyp3GGjtBhDIWd9lQG_I-_CGxCLf4ywRPJQ8mB5UtwNgWbQ23E8m6FhVtTtrwrsl8ROuQXIsKYJPENkU7LurDpyRjSdIkENWJBxGo_Jvu5n7hq7qKL7zFF7hhX8TO1Zpg_kEh65W_hb7ccMdUzsHQRG8U0JrA-6JjVN4eWrCK_7BegPrBGE3VOxw_SdhKnY5vormcA')` 
            }}
          ></div>
          <div className="absolute inset-0 bg-[#0A0A0A]/60 z-10"></div>
        </div>

        <div className="relative z-20 px-4 max-w-xl mx-auto space-y-8">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase leading-tight text-white tracking-tighter">
            SUA PRÓXIMA JORNADA<br />
            <span className="text-brand-orange text-glow">COMEÇA AQUI.</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#c4c7c7] leading-relaxed">
            Nossos engenheiros do atelier de São Paulo estão prontos para lapidar seu projeto idealizado. Reserve seu horário na nossa oficina técnica.
          </p>
          
          <div className="flex justify-center pt-2">
            <button 
              onClick={onBookConsultation}
              className="bg-brand-orange text-black px-10 py-5 font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:brightness-110 orange-glow-btn transition-all active:scale-95"
            >
              AGENDAR CONSULTORIA
            </button>
          </div>
        </div>
      </section>

      {/* 6. NEWSLETTER SUBSCRIPTION FORM */}
      <section className="py-16 px-4 bg-[#0E0E0E] border-t border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-white">ASSINE NOSSA NEWSLETTER</h3>
            <p className="font-sans text-xs text-[#c4c7c7] mt-1.5 leading-relaxed">
              Fique por dentro das últimas criações do atelier, ensaios fotográficos exclusivos de novas máquinas e convites para encontros secretos de proprietários.
            </p>
          </div>

          <div>
            {subscribed ? (
              <div className="bg-brand-orange/10 border border-brand-orange p-4 rounded-sm text-center font-mono text-xs text-brand-orange space-y-1">
                <p className="font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
                  <Sparkles size={14} />
                  INSCRIÇÃO REALIZADA!
                </p>
                <p className="font-sans text-[11px] text-white">Use o código faturamento <strong className="font-mono text-brand-orange">VELOCITY10</strong> e ganhe 10% de desconto na primeira consultoria técnica.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input 
                  type="email" 
                  required
                  placeholder="Seu melhor e-mail" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#0A0A0A] border border-white/10 px-4 py-3 text-white font-sans text-xs rounded-sm focus:border-brand-orange outline-none transition-colors w-full"
                />
                <button 
                  type="submit" 
                  className="bg-accent-chrome text-black hover:bg-white hover:text-black font-mono text-xs font-bold px-6 uppercase tracking-widest transition-colors rounded-sm"
                >
                  OK
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
