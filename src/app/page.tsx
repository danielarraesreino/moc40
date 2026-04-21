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
            analise_rapida: "Nossa IA analisou seu cenário inicial\nAvaliamos o nicho informado e o desafio principal apresentado. Em vez de sugerir uma solução genérica, priorizamos um olhar estratégico sobre operação, presença digital, processo comercial e capacidade real de crescimento.\n\nPróximo passo recomendado\nAntes de indicar ferramentas, campanhas ou automações, o ideal é realizar um diagnóstico consultivo de 60 minutos para mapear prioridades, gargalos e oportunidades concretas.",
            produto_id: "diagnostico_consultivo",
            chamada_venda: "Agende um diagnóstico para mapear suas prioridades.",
            texto_botao: "Agendar Diagnóstico de 60 min"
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
              Consultoria em Tecnologia, IA e Crescimento Digital
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Aceleramos o crescimento de negócios, projetos e organizações com <span className="text-amber-400">inteligência estratégica.</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl leading-relaxed">
              Unimos acesso a tecnologias disruptivas, marketing analytics com apoio de IA e mentoria especializada para pequenas empresas, profissionais autônomos, portais, provedores de conteúdo, serviços de informação na internet e projetos sociais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#ia-diagnostico" className="bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                Experimente nossa Análise com IA <Sparkles size={20} />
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
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-amber-400 hover:shadow-xl transition-all group cursor-pointer flex flex-col h-full">
              <div className="bg-amber-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Store className="text-amber-600" size={32} />
              </div>
              <span className="text-sm font-bold text-amber-700 tracking-wider uppercase">Start Digital</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-4">Pequenas Empresas Locais e Negócios em Estruturação</h3>
              <p className="text-gray-600 mb-6">Organize sua presença digital, fortaleça sua autoridade local e transforme canais básicos em ativos de captação.</p>
              
              <div className="flex-grow">
                <div className="space-y-3 mb-8">
                  <div className="text-sm text-gray-600 border-l-2 border-amber-300 pl-3"><strong className="text-amber-700 block">Diagnóstico local</strong> análise do negócio, concorrência, praça e presença digital atual</div>
                  <div className="text-sm text-gray-600 border-l-2 border-amber-300 pl-3"><strong className="text-amber-700 block">Estruturação da base</strong> Google Business Profile, site essencial, canais de contato e identidade mínima</div>
                  <div className="text-sm text-gray-600 border-l-2 border-amber-300 pl-3"><strong className="text-amber-700 block">Conteúdo de confiança</strong> páginas-chave, prova social, conteúdos de apresentação e diferenciais</div>
                  <div className="text-sm text-gray-600 border-l-2 border-amber-300 pl-3"><strong className="text-amber-700 block">Captação local</strong> SEO local, buscas de intenção, mapa, WhatsApp e campanhas iniciais</div>
                  <div className="text-sm text-gray-600 border-l-2 border-amber-300 pl-3"><strong className="text-amber-700 block">Medição simples</strong> cliques, mensagens, ligações, rotas, visitas e origem dos contatos</div>
                  <div className="text-sm text-gray-600 border-l-2 border-amber-300 pl-3"><strong className="text-amber-700 block">Ajustes rápidos</strong> revisão de palavras-chave, páginas e ofertas conforme resposta real do mercado</div>
                </div>
              </div>

              <div className="mt-auto">
                <p className="text-xs text-gray-500 mb-4 p-3 bg-white rounded-lg border border-gray-100"><strong>Foco:</strong> presença digital, Google, SEO local, site essencial, conteúdo base e canais de contato.</p>
                <div className="flex items-center text-amber-700 font-semibold group-hover:text-amber-600">
                  Ver detalhes da solução <ArrowRight size={18} className="ml-2" />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-blue-500 hover:shadow-xl transition-all group cursor-pointer flex flex-col h-full">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="text-blue-600" size={32} />
              </div>
              <span className="text-sm font-bold text-blue-600 tracking-wider uppercase">Performance</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-4">Profissionais Autônomos e Operações em Crescimento</h3>
              <p className="text-gray-600 mb-6">Estruture um sistema digital mais inteligente, com automações, análise de dados, captação qualificada e melhoria contínua da conversão.</p>
              
              <div className="flex-grow">
                <div className="space-y-3 mb-8">
                  <div className="text-sm text-gray-600 border-l-2 border-blue-300 pl-3"><strong className="text-blue-700 block">Diagnóstico operacional e comercial</strong> oferta, jornada do cliente, gargalos de atendimento e canais ativos</div>
                  <div className="text-sm text-gray-600 border-l-2 border-blue-300 pl-3"><strong className="text-blue-700 block">Arquitetura do funil</strong> páginas, CRM, automações, WhatsApp, captação e classificação de leads</div>
                  <div className="text-sm text-gray-600 border-l-2 border-blue-300 pl-3"><strong className="text-blue-700 block">Aquisição qualificada</strong> SEO, tráfego pago, conteúdo de autoridade e campanhas orientadas por objetivo</div>
                  <div className="text-sm text-gray-600 border-l-2 border-blue-300 pl-3"><strong className="text-blue-700 block">Conversão assistida</strong> scripts, provas, automação de retorno e tratamento de oportunidades</div>
                  <div className="text-sm text-gray-600 border-l-2 border-blue-300 pl-3"><strong className="text-blue-700 block">Analytics e inteligência</strong> leitura de indicadores, custo por lead, taxa de avanço e pontos de perda</div>
                  <div className="text-sm text-gray-600 border-l-2 border-blue-300 pl-3"><strong className="text-blue-700 block">Otimização contínua</strong> melhoria de campanha, oferta, roteiro, página e processo comercial</div>
                </div>
              </div>

              <div className="mt-auto">
                <p className="text-xs text-gray-500 mb-4 p-3 bg-white rounded-lg border border-gray-100"><strong>Foco:</strong> funil, CRM, WhatsApp, campanhas, métricas, otimização comercial e posicionamento de autoridade.</p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-500">
                  Ver detalhes da solução <ArrowRight size={18} className="ml-2" />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-emerald-500 hover:shadow-xl transition-all group cursor-pointer flex flex-col h-full">
              <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="text-emerald-600" size={32} />
              </div>
              <span className="text-sm font-bold text-emerald-700 tracking-wider uppercase">Social Tech</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-4">ONGs, Associações e Projetos Sociais</h3>
              <p className="text-gray-600 mb-6">Digitalize processos, fortaleça a transparência institucional e amplie sua capacidade de mobilização, comunicação e captação.</p>
              
              <div className="flex-grow">
                <div className="space-y-3 mb-8">
                  <div className="text-sm text-gray-600 border-l-2 border-emerald-300 pl-3"><strong className="text-emerald-700 block">Diagnóstico institucional</strong> comunicação, governança, documentos, públicos e maturidade digital</div>
                  <div className="text-sm text-gray-600 border-l-2 border-emerald-300 pl-3"><strong className="text-emerald-700 block">Organização dos ativos</strong> site, páginas institucionais, formulários, base de apoiadores e canais oficiais</div>
                  <div className="text-sm text-gray-600 border-l-2 border-emerald-300 pl-3"><strong className="text-emerald-700 block">Narrativa de impacto</strong> causas, evidências, projetos, resultados, depoimentos e legitimidade pública</div>
                  <div className="text-sm text-gray-600 border-l-2 border-emerald-300 pl-3"><strong className="text-emerald-700 block">Mobilização e captação</strong> campanhas, doações, editais, parceiros, voluntariado e presença digital coerente</div>
                  <div className="text-sm text-gray-600 border-l-2 border-emerald-300 pl-3"><strong className="text-emerald-700 block">Transparência e relacionamento</strong> relatórios, indicadores, atualização recorrente e confiança social</div>
                  <div className="text-sm text-gray-600 border-l-2 border-emerald-300 pl-3"><strong className="text-emerald-700 block">Sustentação do ecossistema</strong> rotina de comunicação, governança de dados e melhoria contínua</div>
                </div>
              </div>

              <div className="mt-auto">
                <p className="text-xs text-gray-500 mb-4 p-3 bg-white rounded-lg border border-gray-100"><strong>Foco:</strong> governança digital, comunicação institucional, visibilidade, doações, voluntariado e prestação de contas.</p>
                <div className="flex items-center text-emerald-700 font-semibold group-hover:text-emerald-600">
                  Ver detalhes da solução <ArrowRight size={18} className="ml-2" />
                </div>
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
              A MOC 4.0 utiliza inteligência artificial para acelerar análises, organizar hipóteses e apoiar decisões com mais clareza. Conte-nos sobre seu negócio e receba uma leitura inicial do cenário, com direcionamentos práticos para o próximo passo.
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
                      ✨ Gerar Diagnóstico Inicial MOC 4.0 ✨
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
                  <h3 className="text-xl font-bold text-white">Leitura Assistida por IA:</h3>
                </div>
                
                <div className="prose prose-invert max-w-none text-blue-50 mb-6">
                  <p className="leading-relaxed text-lg">{aiAnalysis.analise_rapida}</p>
                </div>
                
                <div className="bg-black/20 p-6 rounded-xl border border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Bot size={80} />
                  </div>
                  <h4 className="text-amber-400 font-bold mb-2 uppercase text-sm tracking-wider">Próximo Passo Recomendado</h4>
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
                A MOC 4.0 atua como consultoria estratégica para estruturar o motor digital do seu negócio, projeto ou organização. Nosso trabalho integra frentes fundamentais:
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
                    <p className="mt-2 text-gray-600">Integrações, automações, organização de dados, sites e fluxos digitais para melhorar a operação e apoiar decisões.</p>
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
                    <p className="mt-2 text-gray-600">SEO, campanhas, funis, conteúdo orientado por intenção e uso de IA para acelerar produção, análise e otimização.</p>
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
                    <p className="mt-2 text-gray-600">Diagnósticos aprofundados, oficinas, materiais práticos e acompanhamento para que a solução também fortaleça a capacidade da sua equipe.</p>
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
                  <div className="flex flex-col gap-1 p-4 bg-gray-50 rounded-xl border-l-4 border-amber-500">
                    <span className="font-bold text-gray-800">1. Captação</span>
                    <span className="text-sm text-gray-600">SEO, presença digital, campanhas e canais de entrada</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="h-4 w-px bg-gray-300"></div>
                  </div>
                  <div className="flex flex-col gap-1 p-4 bg-gray-50 rounded-xl border-l-4 border-blue-500">
                    <span className="font-bold text-gray-800">2. Conversão</span>
                    <span className="text-sm text-gray-600">Páginas, proposta de valor, prova social, WhatsApp e atendimento</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="h-4 w-px bg-gray-300"></div>
                  </div>
                  <div className="flex flex-col gap-1 p-4 bg-gray-50 rounded-xl border-l-4 border-emerald-500">
                    <span className="font-bold text-gray-800">3. Nutrição & Entrega</span>
                    <span className="text-sm text-gray-600">Conteúdo, automações, relacionamento e experiência</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="h-4 w-px bg-gray-300"></div>
                  </div>
                  <div className="flex flex-col gap-1 p-4 bg-gray-50 rounded-xl border-l-4 border-purple-500">
                    <span className="font-bold text-gray-800">4. Métricas e Otimização</span>
                    <span className="text-sm text-gray-600">Leitura de dados, ajustes de processo, melhoria da oferta e evolução contínua</span>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h5 className="font-bold text-blue-900 mb-2">Fidelização como eixo transversal</h5>
                    <p className="text-sm text-gray-600">A fidelização não é uma etapa isolada: ela é construída ao longo de toda a jornada, pela qualidade da captação, da conversão, da entrega e do relacionamento.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
