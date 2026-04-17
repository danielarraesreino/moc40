import React from 'react';
import { 
  ArrowLeft, Store, ExternalLink, Code, 
  Bot, HeartHandshake, Zap, Scale, Video,
  CheckCircle2, UtensilsCrossed, ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export default function Lojinha() {
  const products = [
    {
      id: "aleroprice",
      title: "AleroPrice SaaS",
      category: "Gestão e Precificação",
      description: "Sistema completo em nuvem para gestão de restaurantes. Controle o custo dos pratos, calcule margens de lucro, precifique corretamente e gere catálogos de vendas instantâneos.",
      icon: <UtensilsCrossed size={32} className="text-amber-500" />,
      tag: "Mais Vendido",
      bgGradient: "from-amber-100 to-amber-50",
      border: "border-amber-200",
      features: [
        "Ficha Técnica de Pratos Automática",
        "Gestão de Margem e CMV",
        "Catálogo Digital Integrado"
      ],
      demoLink: "#"
    },
    {
      id: "botjuridico",
      title: "MOC LegalBot",
      category: "Automação para Advogados",
      description: "Chatbot de inteligência artificial treinado para triagem de clientes jurídicos. Ele entende a dor do cliente, qualifica o lead e agenda a consulta sem você mover um dedo.",
      icon: <Scale size={32} className="text-blue-600" />,
      tag: "Lançamento",
      bgGradient: "from-blue-100 to-blue-50",
      border: "border-blue-200",
      features: [
        "Triagem com IA 24h/7",
        "Interação direta via WhatsApp",
        "Integração com Agenda do Escritório"
      ],
      demoLink: "#"
    },
    {
      id: "caminhos",
      title: "OpenClaw Automations",
      category: "Mineração e Dados B2B",
      description: "Extraia dados reais do mapa (OSM) e da web para enriquecer seus leads. Essencial para empresas B2B que precisam captar clientes e automatizar fluxos comerciais regionalizados.",
      icon: <Bot size={32} className="text-purple-600" />,
      bgGradient: "from-purple-100 to-purple-50",
      border: "border-purple-200",
      features: [
        "Extração Automática de Leads B2B",
        "Integração Nativa com Telegram/CRM",
        "Processamento usando LLMs"
      ],
      demoLink: "#"
    },
    {
      id: "iphegresso",
      title: "Plataforma Offline-First",
      category: "Social Tech (ONGs)",
      description: "Sistema PWA resiliente focado em coletas de dados de campo. Se você é uma OSC, prefeitura ou coletivo coletando dados sem internet, esse é o seu aplicativo.",
      icon: <HeartHandshake size={32} className="text-emerald-600" />,
      bgGradient: "from-emerald-100 to-emerald-50",
      border: "border-emerald-200",
      features: [
        "Funciona 100% sem internet (PouchDB)",
        "Sincronização em Nuvem sob demanda",
        "Relatórios e Dashboards Dinâmicos"
      ],
      demoLink: "#"
    },
    {
      id: "gerador-video",
      title: "Gerador de Vídeos IA",
      category: "Marketing de Performance",
      description: "Ferramenta SaaS que transforma texto e prompts em vídeos curtos e envolventes para campanhas de Meta Ads e TikTok. Ideal para Dropshippers e Info-produtos.",
      icon: <Video size={32} className="text-rose-600" />,
      bgGradient: "from-rose-100 to-rose-50",
      border: "border-rose-200",
      features: [
        "Criação Míssil: Renderização Expressa",
        "Roteiros e Locução com IA",
        "Templates virais"
      ],
      demoLink: "#"
    },
    {
      id: "site-evento",
      title: "Template Eventos e Associações",
      category: "Sites Prontos / White-Label",
      description: "Site institucional profissional perfeito para feiras locais (como a Feira de Barão Geraldo), coletivos e eventos. Adicionamos a marca do seu evento e ele vai ao ar em 24h.",
      icon: <Code size={32} className="text-gray-600" />,
      bgGradient: "from-gray-100 to-gray-50",
      border: "border-gray-200",
      features: [
        "Design Moderno e Responsivo",
        "Painel Básico para Avisos",
        "Otimizado para Busca Local (SEO)"
      ],
      demoLink: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">


      {/* Hero da Loja */}
      <section className="bg-blue-950 text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-blue-600/30 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 text-amber-400 font-semibold tracking-wide text-sm">
            <Store size={18} /> VITRINE OFICIAL
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">MOC Software & Sites Prontos</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto mb-8">
            Nossos sistemas são testados na vida real. Escolha a sua solução e receba um acesso gratuito antes mesmo de falarmos de preço. Entregamos clareza primeiro.
          </p>
        </div>
      </section>

      {/* Grid de Produtos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className={`bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border ${product.border} overflow-hidden group flex flex-col h-full`}>
              
              {/* Header do Card */}
              <div className={`p-6 bg-gradient-to-br ${product.bgGradient} relative`}>
                {product.tag && (
                  <span className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase rounded-full shadow-sm text-gray-800">
                    {product.tag}
                  </span>
                )}
                <div className="bg-white w-16 h-16 rounded-2xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {product.icon}
                </div>
                <div className="text-sm font-bold text-gray-500 mb-1">{product.category}</div>
                <h3 className="text-2xl font-bold text-gray-900">{product.title}</h3>
              </div>

              {/* Corpo do Card */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* CTA do Card */}
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                  <a href={product.demoLink} className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                    Ver Demo <ExternalLink size={16} />
                  </a>
                  <a href={`https://wa.me/5519999999999?text=Tenho%20interesse%20na%20solução%20${product.title}.%20Poderíamos%20agendar%20meu%20teste?`} target="_blank" rel="noreferrer" className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                    Solicitar Trial
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Promessa */}
      <section className="max-w-4xl mx-auto px-4 mt-24 text-center">
        <div className="bg-gradient-to-r from-amber-100 to-yellow-50 rounded-3xl p-8 border border-amber-200">
          <Zap size={40} className="text-amber-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">A Promessa MOC 4.0</h3>
          <p className="text-lg text-gray-700">
            Nenhuma solução é igual à outra. Adaptamos nossos templates, integrações e agentes autônomos para exatamente o que você precisa. <strong>Você testa em seu ambiente real antes de fechar contrato.</strong>
          </p>
        </div>
      </section>

    </div>
  );
}
