import React from 'react';
import { Calendar, Zap, Sparkles, ArrowRight } from 'lucide-react';

export default function BlogCTA() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 mb-10">
      <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-[40px] p-8 sm:p-12 shadow-2xl relative overflow-hidden text-white border border-blue-800">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-blue-800/50 border border-blue-700 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
              OFERTA EXCLUSIVA DO BLOG
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold mb-6 leading-tight">
              Pronto para colocar a <span className="text-amber-400">IA no Coração</span> do seu Negócio?
            </h3>
            <p className="text-blue-100/80 text-lg mb-8 leading-relaxed">
              Não fique apenas na leitura. Implemente agora as estratégias que transformam tecnologia em faturamento real.
            </p>
            
            <a 
              href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0l-rI6Jv3f_0G7G-Xm-Q0q0_xGZ_1m_qZ-X-X-X" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-blue-950 font-black px-8 py-5 rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 group"
            >
              Agendar Call de 20 min <Calendar size={20} className="group-hover:rotate-12 transition-transform" />
            </a>
            <p className="text-xs text-blue-300 mt-4 opacity-70 italic">
              *Definiremos seu plano de ação para os próximos 30 dias.
            </p>
          </div>

          <div className="space-y-4">
            {/* Promo Cards */}
            <div className="bg-blue-800/30 backdrop-blur-sm border border-blue-700/50 p-6 rounded-3xl hover:bg-blue-800/40 transition-colors">
              <div className="flex items-center gap-4 mb-2">
                <div className="bg-amber-500 p-2 rounded-xl text-blue-950">
                  <Zap size={20} fill="currentColor" />
                </div>
                <h4 className="font-bold text-xl text-white">Combo Start Digital</h4>
              </div>
              <p className="text-blue-200 text-sm mb-3">Tudo o que você precisa para começar a captar leads em 72h.</p>
              <span className="inline-block bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded-md">
                10% OFF NO PIX
              </span>
            </div>

            <div className="bg-blue-800/30 backdrop-blur-sm border border-blue-700/50 p-6 rounded-3xl hover:bg-blue-800/40 transition-colors">
              <div className="flex items-center gap-4 mb-2">
                <div className="bg-blue-500 p-2 rounded-xl text-white">
                  <Sparkles size={20} fill="currentColor" />
                </div>
                <h4 className="font-bold text-xl text-white">Mentoria IA Flash</h4>
              </div>
              <p className="text-blue-200 text-sm mb-3">4 sessões intensivas para automatizar seus processos com propósito.</p>
              <a href="https://wa.me/5519981121117?text=Quero%20saber%20mais%20sobre%20a%20Mentoria%20IA%20Flash" className="text-amber-400 text-sm font-bold flex items-center gap-1 hover:underline">
                Saber Mais <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
