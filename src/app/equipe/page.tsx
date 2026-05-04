import React from 'react';
import { client } from '@/sanity/lib/client';
import { PortableText } from '@portabletext/react';
import { User, Mail, Hash, Sparkles } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 60; // Revalidate every 60 seconds

async function getTeam() {
  const query = `*[_type == "author"] | order(name asc) {
    _id,
    name,
    role,
    slug,
    topics,
    bio,
    image {
      asset-> {
        url
      }
    }
  }`;
  return client.fetch(query);
}

// Custom components for PortableText if needed
const ptComponents = {
  marks: {
    link: ({value, children}: any) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
      return (
        <a href={value?.href} target={target} rel={target === '_blank' ? 'noindex nofollow' : ''} className="text-amber-600 font-semibold hover:text-amber-700 underline underline-offset-2">
          {children}
        </a>
      )
    }
  }
};

export default async function EquipePage() {
  const team = await getTeam();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero da Equipe */}
      <section className="pt-20 pb-16 bg-blue-950 relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-800/50 border border-blue-400/30 text-amber-400 text-sm font-semibold tracking-wider mb-6">
            NOSSA EQUIPE
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Mentes que Transformam <span className="text-amber-400">Tecnologia em Proximidade.</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Unimos a precisão da engenharia de software com a sensibilidade da inovação social para entregar resultados que fazem sentido na ponta.
          </p>
        </div>
      </section>

      {/* Grid de Membros */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {team.map((member: any) => (
            <div key={member._id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row h-full hover:shadow-2xl transition-all duration-300">
              
              {/* Foto de Perfil */}
              <div className="md:w-2/5 relative min-h-[300px]">
                {member.image?.asset?.url ? (
                  <img 
                    src={member.image.asset.url} 
                    alt={member.name} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-blue-100 flex items-center justify-center text-blue-600">
                    <User size={64} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent md:bg-gradient-to-r"></div>
              </div>

              {/* Informações */}
              <div className="p-8 md:w-3/5 flex flex-col">
                <div className="mb-6">
                  <h2 className="text-3xl font-extrabold text-blue-950 mb-1">{member.name}</h2>
                  <p className="text-amber-600 font-bold text-lg">{member.role || 'Membro do Time'}</p>
                </div>

                <div className="prose prose-blue max-w-none text-gray-600 mb-8 flex-1">
                  <PortableText value={member.bio} components={ptComponents} />
                </div>

                {/* Hashtags/Temas */}
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {member.topics?.map((topic: string) => (
                      <span key={topic} className="flex items-center gap-1 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-semibold">
                        <Hash size={12} className="text-amber-500" /> {topic}
                      </span>
                    ))}
                  </div>

                  <Link 
                    href={`https://wa.me/${member.name === 'Daniel Arraes Reino' ? '5519993257342' : '5519981121117'}?text=Olá%20${member.name},%20vi%20seu%20perfil%20no%20site%20da%20MOC%204.0!`}
                    target="_blank"
                    className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-2xl shadow-md transition-all hover:-translate-y-1"
                  >
                    Conectar com {member.name.split(' ')[0]} <Sparkles size={18} className="text-amber-400" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-950 mb-6">Traga seu Projeto para a MOC 4.0</h2>
          <p className="text-lg text-gray-600 mb-10">
            Nossa equipe está pronta para desenhar a solução que seu negócio ou organização precisa para ganhar escala e impacto.
          </p>
          <Link href="/#ia-diagnostico" className="inline-block bg-amber-500 hover:bg-amber-400 text-blue-950 font-extrabold px-10 py-5 rounded-full shadow-xl transition-all hover:scale-105 active:scale-95">
            Iniciar Diagnóstico Gratuito
          </Link>
        </div>
      </section>
    </div>
  );
}
