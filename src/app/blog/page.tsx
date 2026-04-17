import React from 'react';
import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { ArrowRight, Calendar } from 'lucide-react';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog MOC 4.0 | Estratégias Digitais para Negócios',
  description: 'Insights práticos sobre inteligência artificial, SEO e crescimento digital aplicados ao seu negócio local.',
};

export const revalidate = 60; // Revalidate every 60 seconds

async function getPosts() {
  const query = `*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    publishedAt,
    "excerpt": array::join(string::split((pt::text(body)), "")[0..120], "") + "...",
    mainImage {
      asset-> {
        url
      }
    },
    author-> {
      name,
      image {
        asset-> {
          url
        }
      }
    }
  }`;
  return client.fetch(query);
}

export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header do Blog */}
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 border border-blue-200 text-blue-800 text-sm font-semibold tracking-wider mb-4">
            MOC BLOG
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Estratégias e <span className="text-amber-500">Inovação</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Insights práticos sobre inteligência artificial, SEO e crescimento digital aplicados ao seu negócio local.
          </p>
        </div>

        {/* Mosaico de Posts */}
        {posts.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Nenhum post encontrado.</h3>
            <p className="text-gray-500">Acesse /studio para criar o seu primeiro post!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: any) => (
              <Link 
                href={`/blog/${post.slug?.current}`} 
                key={post._id}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Capa */}
                <div className="aspect-[16/9] bg-gray-100 overflow-hidden relative">
                  {post.mainImage?.asset?.url ? (
                    <img 
                      src={post.mainImage.asset.url} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-blue-900 text-amber-500">
                      MOC 4.0
                    </div>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Data & Autor */}
                  <div className="flex items-center justify-between mb-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} /> 
                      {new Date(post.publishedAt || Date.now()).toLocaleDateString('pt-BR', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </span>
                  </div>
                  
                  {/* Título & Resumo */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors line-clamp-3">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-3 mb-6 flex-1">
                    {post.excerpt !== '...' ? post.excerpt : 'Leia o artigo completo para descobrir insights estratégicos que vão mudar a tração da sua empresa hoje mesmo.'}
                  </p>

                  {/* Footer / Read More */}
                  <div className="flex items-center gap-2 text-blue-600 font-bold group-hover:text-blue-500 mt-auto">
                    Ler Artigo <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
