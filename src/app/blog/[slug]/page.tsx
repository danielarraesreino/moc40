import React from 'react';
import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { PortableText } from '@portabletext/react';
import { Calendar, ArrowLeft, User } from 'lucide-react';
import { notFound } from 'next/navigation';

export const revalidate = 60; // SSR with Revalidation

// Custom Portable Text components para renderizar imagens e vídeos do Youtube ricos
const ptComponents = {
  types: {
    image: ({ value }: any) => {
      // Usaremos apenas url simples aqui para agilizar, em prod seria ideal usar o urlBuilder do Sanity
      if (!value?.asset?._ref) return null;
      // Truque simples para montar a URL da imagem baseada no _ref sem instalar libs de image format
      // O ref vem como: image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg
      const parts = value.asset._ref.split('-');
      const id = parts[1];
      const dimensions = parts[2];
      const format = parts[3];
      const url = `https://cdn.sanity.io/images/sie9sal2/production/${id}-${dimensions}.${format}`;
      
      return (
        <figure className="my-10">
          <img src={url} alt={value.alt || 'Imagem do blog'} className="rounded-2xl w-full object-cover shadow-lg" />
          {value.alt && <figcaption className="text-center text-sm text-gray-500 mt-3">{value.alt}</figcaption>}
        </figure>
      );
    },
    youtube: ({ value }: any) => {
      const { url } = value;
      if (!url) return null;
      // Extrair ID do youtube
      const stringUrl = String(url);
      const videoIdMatch = stringUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?]+)/);
      const videoId = videoIdMatch ? videoIdMatch[1] : '';

      if (!videoId) return null;

      return (
        <div className="my-10 relative aspect-video rounded-2xl overflow-hidden shadow-xl border border-gray-100">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?rel=0`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          ></iframe>
        </div>
      );
    }
  },
  marks: {
    link: ({value, children}: any) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
      return (
        <a href={value?.href} target={target} rel={target === '_blank' ? 'noindex nofollow' : ''} className="text-blue-600 font-semibold hover:text-blue-800 underline decoration-blue-300 underline-offset-2">
          {children}
        </a>
      )
    }
  }
};

async function getPost(slug: string) {
  const query = `*[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    body,
    publishedAt,
    mainImage {
      asset-> { url }
    },
    author-> {
      name,
      image { asset-> { url } }
    },
    categories[]-> { title }
  }`;
  return client.fetch(query, { slug });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await getPost(resolvedParams.slug);
  
  if (!post) {
    return { title: 'Post não encontrado' };
  }

  // Gera uma descrição a partir do excerpt extraindo um resumo básico do body sem html
  return {
    title: `${post.title} | MOC 4.0`,
    description: "Insights exclusivos da MOC 4.0 sobre estratégias digitais.",
    openGraph: {
      title: post.title,
      description: "Leia mais sobre esse assunto em nosso blog.",
      images: [
        post.mainImage?.asset?.url ? post.mainImage.asset.url : '/logo.png'
      ]
    }
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await getPost(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-white pb-20">
      {/* Blog Hero */}
      <header className="pt-20 pb-16 bg-gradient-to-b from-gray-50 to-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/blog" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-amber-600 transition-colors mb-8 group">
            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Voltar para o Blog
          </Link>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {post.categories?.map((cat: any) => (
              <span key={cat.title} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {cat.title}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-950 tracking-tight leading-tight mb-8">
            {post.title}
          </h1>

          {/* Meta (Author & Date) */}
          <div className="flex items-center gap-6 border-t border-gray-200 pt-6">
            <div className="flex items-center gap-3">
              {post.author?.image?.asset?.url ? (
                <img src={post.author.image.asset.url} alt={post.author.name} className="w-12 h-12 rounded-full object-cover shadow-sm border border-gray-200" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <User size={24} />
                </div>
              )}
              <div>
                <p className="font-bold text-gray-900">{post.author?.name || 'Equipe MOC'}</p>
                <p className="text-sm text-gray-500">Autor</p>
              </div>
            </div>
            
            <div className="w-px h-10 bg-gray-200"></div>
            
            <div className="flex flex-col">
              <p className="font-bold text-gray-900">Publicado em</p>
              <p className="text-sm text-gray-500 flex items-center gap-1.5">
                <Calendar size={14} />
                {new Date(post.publishedAt || Date.now()).toLocaleDateString('pt-BR', {
                  day: '2-digit', month: 'long', year: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      {post.mainImage?.asset?.url && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="aspect-[21/9] md:aspect-[2.35/1] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={post.mainImage.asset.url} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg md:prose-xl prose-blue max-w-none prose-headings:font-bold prose-headings:text-blue-950 prose-a:text-amber-600 hover:prose-a:text-amber-700 prose-img:rounded-2xl">
          <PortableText value={post.body} components={ptComponents} />
        </div>
      </div>
      
      {/* CTA Footer */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-3xl p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <h3 className="text-2xl font-bold text-white mb-4 relative z-10">Precisando de resultados reais com Inteligência Digital?</h3>
          <p className="text-blue-200 mb-8 max-w-xl mx-auto relative z-10">
            Fale com nossos consultores hoje e descubra como o método MOC 4.0 pode ser implementado no seu nicho.
          </p>
          <a href="https://wa.me/5519981121117" target="_blank" rel="noopener noreferrer" className="inline-flex bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold px-8 py-4 rounded-full shadow-lg transition-transform hover:-translate-y-1 relative z-10">
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
