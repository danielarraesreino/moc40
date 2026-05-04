"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Store, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Area */}
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="MOC 4.0 Logo" className="h-10 w-10 object-contain rounded-lg p-0.5" />
            <span className="font-bold text-2xl tracking-tight text-blue-900">MOC <span className="text-amber-600">4.0</span></span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {/* <Link href="/lojinha" className="text-green-700 hover:text-green-800 font-bold transition-colors flex items-center gap-1"><Store size={16} /> Loja MOC</Link> */}
            <Link href="/#solucoes" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Soluções</Link>
            {/* <Link href="/blog" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Blog</Link> */}
            <Link href="/equipe" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Equipe</Link>
            <Link href="/#publicos" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Para Quem</Link>
            <Link href="/#metodologia" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Metodologia</Link>
            <Link href="/#ia-diagnostico" className="text-amber-700 hover:text-amber-800 font-medium transition-colors flex items-center gap-1">
              <Sparkles size={16} /> IA Express
            </Link>
            <a href="https://wa.me/5519981121117" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2">
              Fale com Consultor
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-blue-600 focus:outline-none"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {/* <Link href="/lojinha" className="block px-3 py-2 text-base font-bold text-green-700 hover:text-green-800 hover:bg-green-50 flex items-center gap-2"><Store size={18} /> Loja MOC</Link> */}
            <Link href="/#solucoes" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Soluções</Link>
            {/* <Link href="/blog" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Blog</Link> */}
            <Link href="/equipe" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Equipe</Link>
            <Link href="/#publicos" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Para Quem</Link>
            <Link href="/#metodologia" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Metodologia</Link>
            <Link href="/#ia-diagnostico" className="block px-3 py-2 text-base font-medium text-amber-700 hover:bg-amber-50 flex items-center gap-2">
              <Sparkles size={18} /> IA Express
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
