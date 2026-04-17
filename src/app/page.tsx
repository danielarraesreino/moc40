"use client";
import React, { useState } from 'react';
import { 
  Menu, X, ChevronRight, MessageCircle, 
  Store, User, Heart, Code, TrendingUp, 
  GraduationCap, ArrowRight, Sparkles, Loader2, Bot
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Estados para a funcionalidade de IA (Gemini)
  const [niche, setNiche] = useState('');
  const [goal, setGoal] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Integração com Robô Decisor (Backend API)
  const handleGenerateAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche || !goal) return;
    
    setIsAnalyzing(true);
    setAiAnalysis(null);

    let attempt = 0;
    const delays = [1000, 2000, 4000, 8000, 16000]; // Exponential backoff

    while (attempt < 5) {
      try {
        const response = await fetch('/api/diagnostico', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ niche, goal })
        });
        
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const data = await response.json();
        
        if (data && data.analise_rapida) {
          setAiAnalysis(data);
          break;
        } else {
          throw new Error('Resposta inválida da API');
        }
      } catch (err) {
        if (attempt === 4) {
          setAiAnalysis({
            analise_rapida: "Desculpe, nossos servidores de inteligência artificial estão muito requisitados no momento. Por favor, tente novamente em instantes ou chame direto no WhatsApp!",
            produto_id: "consultoria_padrao",
            chamada_venda: "Vamos resolver seu problema pessoalmente.",
            texto_botao: "Chamar no WhatsApp"
          });
          break;
        }
        await new Promise(r => setTimeout(r, delays[attempt]));
        attempt++;
      }
    }
    
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">


      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20 lg:py-32 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-800/50 border border-blue-400/30 text-blue-200 text-sm font-semibold tracking-wider mb-6">
              AGÊNCIA DE ESTRATÉGIA DIGITAL
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Acelerando o crescimento do seu negócio com <span className="text-amber-400">Inteligência.</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl leading-relaxed">
              Unimos Tecnologia, Marketing impulsionado por IA e Mentoria especializada para Pequenas Empresas, Autônomos e Projetos Sociais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#ia-diagnostico" className="bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                Experimente nossa IA <Sparkles size={20} />
              </a>
              <button className="bg-transparent border border-blue-300 hover:bg-blue-800/50 text-white font-medium px-8 py-4 rounded-full transition-all flex items-center justify-center">
                Conhecer os Pacotes
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Segmentação de Clientes (As 3 Portas) */}
      <section id="publicos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Soluções desenhadas para a sua realidade</h2>
            <p className="mt-4 text-xl text-gray-600">Escolha o seu perfil para ver como podemos ajudar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-amber-400 hover:shadow-xl transition-all group cursor-pointer">
              <div className="bg-amber-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Store className="text-amber-600" size={32} />
              </div>
              <span className="text-sm font-bold text-amber-700 tracking-wider uppercase">Start Digital</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-4">Pequenas Empresas Locais</h3>
              <p className="text-gray-600 mb-6">Atraia clientes da sua região com SEO Local, Google Meu Negócio e campanhas direcionadas para vendas reais.</p>
              <div className="flex items-center text-amber-700 font-semibold group-hover:text-amber-600">
                Ver estratégia <ArrowRight size={18} className="ml-2" />
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-blue-500 hover:shadow-xl transition-all group cursor-pointer">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="text-blue-600" size={32} />
              </div>
              <span className="text-sm font-bold text-blue-600 tracking-wider uppercase">Performance</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-4">Profissionais Autônomos</h3>
              <p className="text-gray-600 mb-6">Construa autoridade, automatize seu atendimento e crie um funil de captação que trabalha por você 24h por dia.</p>
              <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-500">
                Ver estratégia <ArrowRight size={18} className="ml-2" />
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-emerald-500 hover:shadow-xl transition-all group cursor-pointer">
              <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="text-emerald-600" size={32} />
              </div>
              <span className="text-sm font-bold text-emerald-700 tracking-wider uppercase">Social Tech</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-4">ONGs e Associações</h3>
              <p className="text-gray-600 mb-6">Digitalize sua causa. Estratégias exclusivas para captação de recursos, transparência e engajamento de voluntários.</p>
              <div className="flex items-center text-emerald-700 font-semibold group-hover:text-emerald-600">
                Ver estratégia <ArrowRight size={18} className="ml-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: Gemini AI Integration */}
      <section id="ia-diagnostico" className="py-20 bg-gradient-to-br from-slate-900 to-blue-950 text-white relative overflow-hidden">
        {/* Decorativos de fundo */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[10%] right-[10%] w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[10%] left-[10%] w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm mb-6 border border-white/20">
              <Bot size={32} className="text-amber-400" />
            </div>
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">Diagnóstico Expresso com IA</h2>
            <p className="text-xl text-blue-200 max-w-2xl mx-auto">
              Nossa agência usa inteligência artificial para otimizar processos. Experimente agora: conte-nos sobre o seu negócio e receba uma estratégia rápida na hora.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
            <form onSubmit={handleGenerateAnalysis} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="niche" className="block text-sm font-medium text-blue-200 mb-2">Qual é o nicho do seu negócio?</label>
                  <input
                    type="text"
                    id="niche"
                    placeholder="Ex: Clínica Odontológica, ONG de Educação, Advocacia..."
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="goal" className="block text-sm font-medium text-blue-200 mb-2">Qual seu principal desafio ou objetivo?</label>
                  <input
                    type="text"
                    id="goal"
                    placeholder="Ex: Atrair pacientes da região, Captar mais doadores..."
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                    required
                  />
                </div>
              </div>
              
              <div className="flex justify-center mt-8">
                <button 
                  type="submit" 
                  disabled={isAnalyzing || !niche || !goal}
                  className="bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 disabled:cursor-not-allowed text-blue-950 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 w-full md:w-auto text-lg focus:outline-none focus:ring-4 focus:ring-amber-300"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 size={24} className="animate-spin" /> Processando Análise...
                    </>
                  ) : (
                    <>
                      ✨ Gerar Estratégia MOC 4.0 ✨
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Resultado da IA Estruturado (Robô Decisor) */}
            {aiAnalysis && (
              <div className="mt-10 p-6 sm:p-8 bg-blue-900/50 border border-blue-400/30 rounded-2xl animate-fade-in-up">
                <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-4">
                  <div className="bg-amber-500/20 p-2 rounded-lg">
                    <Sparkles className="text-amber-400" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Nosso Robô Decisor Analisou seu Negócio:</h3>
                </div>
                
                <div className="prose prose-invert max-w-none text-blue-50 mb-6">
                  <p className="leading-relaxed text-lg">{aiAnalysis.analise_rapida}</p>
                </div>
                
                <div className="bg-black/20 p-6 rounded-xl border border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Bot size={80} />
                  </div>
                  <h4 className="text-amber-400 font-bold mb-2 uppercase text-sm tracking-wider">A Solução Ideal Pra Você</h4>
                  <p className="text-white font-medium mb-6 relative z-10">{aiAnalysis.chamada_venda}</p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                    <a 
                      href={`/lojinha#${aiAnalysis.produto_id}`}
                      className="flex-1 bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold py-3 px-4 rounded-xl text-center transition-colors shadow-lg"
                    >
                      {aiAnalysis.texto_botao}
                    </a>
                    <a 
                      href={`https://wa.me/5519999999999?text=Olá,%20o%20robô%20decisor%20me%20recomendou%20a%20solução%20${aiAnalysis.produto_id}.%20Gostaria%20de%20dúvidas!`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                    >
                      <MessageCircle size={20} /> Falar no WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Proposta de Valor / Pilares */}
      <section id="metodologia" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">A Metodologia MOC 4.0</h2>
              <p className="text-lg text-gray-600 mb-8">
                Não somos apenas uma agência que faz posts. Nós construímos o motor digital do seu negócio através de três pilares fundamentais.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center text-blue-700">
                      <Code size={24} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">TI & Processos Digitais</h4>
                    <p className="mt-2 text-gray-600">Integrações, automações (WhatsApp/CRM), criação de sites e dados organizados para tomadas de decisão.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-amber-200 flex items-center justify-center text-amber-700">
                      <TrendingUp size={24} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Marketing & Conteúdo com IA</h4>
                    <p className="mt-2 text-gray-600">SEO local, funis de venda, anúncios (Google/Meta) e produção de roteiros e textos acelerados por Inteligência Artificial.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700">
                      <GraduationCap size={24} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Educação & Mentoria</h4>
                    <p className="mt-2 text-gray-600">Oficinas, e-books, diagnósticos profundos e capacitação sob medida para que você entenda o que está sendo feito.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-400 rounded-full blur-2xl opacity-40"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600 rounded-full blur-2xl opacity-20"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-center mb-8 text-blue-900">O Ciclo de Crescimento</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border-l-4 border-amber-500">
                    <span className="font-bold text-gray-800">1. Captação</span>
                    <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">Anúncios & SEO</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="h-6 w-px bg-gray-300"></div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border-l-4 border-blue-500">
                    <span className="font-bold text-gray-800">2. Conversão</span>
                    <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">Landing Pages & WhatsApp</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="h-6 w-px bg-gray-300"></div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border-l-4 border-emerald-500">
                    <span className="font-bold text-gray-800">3. Nutrição & Entrega</span>
                    <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">E-mail Mkt & Automação</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="h-6 w-px bg-gray-300"></div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-blue-600 text-white rounded-xl shadow-md">
                    <span className="font-bold">4. Fidelização</span>
                    <span className="text-sm bg-blue-800 px-3 py-1 rounded-full text-blue-100">Mentoria Contínua</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 text-white p-1 rounded font-bold text-lg flex items-center justify-center h-8 w-8">
                M
              </div>
              <span className="font-bold text-xl tracking-tight">MOC <span className="text-amber-500">4.0</span></span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Agência especializada em estratégias digitais, inteligência artificial e automação para pequenos negócios e ONGs.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-100">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#ia-diagnostico" className="hover:text-amber-400 transition-colors">Diagnóstico com IA</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Oficinas e Cursos</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Planos de Assinatura</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-100">Contato</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Campinas, SP e Região</li>
              <li>contato@moc40.com.br</li>
              <li>SEO Local & Google Meu Negócio</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; 2025 MOC 4.0. Todos os direitos reservados.
        </div>
      </footer>

      {/* Botão Flutuante do WhatsApp */}
      <a 
        href="https://wa.me/5519999999999?text=Olá,%20gostaria%20de%20agendar%20um%20diagnóstico%20gratuito!" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/30 transition-all z-50 flex items-center justify-center group"
      >
        <MessageCircle size={28} />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 ease-in-out font-medium">
          Falar com Consultor
        </span>
      </a>
    </div>
  );
}
