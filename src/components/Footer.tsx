import React from 'react';
import { MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <>
      {/* Footer Minimalista */}
      <footer className="bg-gray-900 text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 text-white p-1 rounded font-bold text-lg flex items-center justify-center h-8 w-8">
                M
              </div>
              <span className="font-bold text-xl tracking-tight">MOC <span className="text-amber-500">4.0</span></span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Consultoria em TI, IA, narrativa generativa e governança responsável para crescimento digital com método.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-100">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/#ia-diagnostico" className="hover:text-amber-400 transition-colors">Diagnóstico com IA</a></li>
              <li><a href="/equipe" className="hover:text-amber-400 transition-colors">Equipe MOC</a></li>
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
        href="https://wa.me/5519981121117?text=Olá,%20gostaria%20de%20agendar%20um%20diagnóstico%20gratuito!" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/30 transition-all z-50 flex items-center justify-center group"
      >
        <MessageCircle size={28} />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 ease-in-out font-medium">
          Falar com Consultor
        </span>
      </a>
    </>
  );
};

export default Footer;
