'use client';

import Image from 'next/image';

export default function Portfolio() {
  const portfolioSections = [
    {
      title: '🦷 Implantologie & Prothèses',
      items: [
        {
          id: 'implant-1',
          before: '/portfolio/implant-before-1.webp',
          after: '/portfolio/implant-after-1.webp',
          category: 'before-after',
          description: 'Restauration d\'implant avec couronne naturelle',
          quality: 'Technique Ferrari robotisée'
        },
        {
          id: 'implant-2',
          before: '/portfolio/implant-before-2.webp',
          after: '/portfolio/implant-after-2.webp',
          category: 'before-after',
          description: 'Remplacement de plusieurs dents',
          quality: 'Sourire radieux et naturel'
        },
        {
          id: 'implant-3',
          before: '/portfolio/implant-before-3.webp',
          after: '/portfolio/implant-after-3.webp',
          category: 'before-after',
          description: 'Transformation complète du sourire',
          quality: 'Résultat durable et esthétique'
        }
      ]
    },
    {
      title: '🎯 Orthodontie Adulte & Enfant',
      items: [
        {
          id: 'ortho-1',
          before: '/portfolio/ortho-before-1.webp',
          after: '/portfolio/ortho-after-1.webp',
          category: 'before-after',
          description: 'Correction d\'alignement dentaire adulte',
          quality: 'Traitement progressif et discret'
        },
        {
          id: 'ortho-2',
          before: '/portfolio/ortho-before-2.webp',
          after: '/portfolio/ortho-after-2.webp',
          category: 'before-after',
          description: 'Correction malocclusion enfant',
          quality: 'Résultat naturel et fonctionnel'
        },
        {
          id: 'ortho-3',
          before: '/portfolio/ortho-before-3.webp',
          after: '/portfolio/ortho-after-3.webp',
          category: 'before-after',
          description: 'Sourire équilibré et harmonieux',
          quality: 'Confiance retrouvée'
        }
      ]
    },
    {
      title: '✨ Esthétique & Blanchiment',
      items: [
        {
          id: 'aesthetic-1',
          before: '/portfolio/aesthetic-before-1.webp',
          after: '/portfolio/aesthetic-after-1.webp',
          category: 'before-after-large',
          description: 'Blanchiment dentaire professionnel',
          quality: 'Sourire lumineux et éclatant'
        },
        {
          id: 'aesthetic-2',
          before: '/portfolio/aesthetic-before-2.webp',
          after: '/portfolio/aesthetic-after-2.webp',
          category: 'before-after-large',
          description: 'Facettes esthétiques Lumineers',
          quality: 'Sourire naturel et harmonieux'
        }
      ]
    }
  ];

  return (
    <section className="py-16 bg-white" id="portfolio">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-3">Portfolio</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Découvrez nos réalisations et transformations dentaires. Chaque sourire raconte une histoire de qualité et d&apos;expertise.
          </p>
        </div>

        {portfolioSections.map((section) => (
          <div key={section.title} className="mb-16">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
              {section.title}
            </h3>

            {section.items[0]?.category === 'before-after' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {section.items.map((item) => (
                  <div
                    key={item.id}
                    className="group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
                  >
                    <div className="grid grid-cols-2 gap-0">
                      <div className="relative h-56 bg-slate-100">
                        <Image
                          src={item.before}
                          alt={`${item.description} avant`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 50vw, 17vw"
                        />
                        <div className="absolute left-3 top-3 rounded-full bg-slate-900/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
                          Avant
                        </div>
                      </div>
                      <div className="relative h-56 bg-slate-100">
                        <Image
                          src={item.after}
                          alt={`${item.description} après`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 50vw, 17vw"
                        />
                        <div className="absolute left-3 top-3 rounded-full bg-emerald-600/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
                          Après
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-white">
                      <p className="text-sm font-medium text-slate-700">{item.description}</p>
                      <p className="text-xs text-slate-500 mt-1">{item.quality}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.items.map((item) => (
                  <div key={item.id} className="group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                    <div className="grid grid-rows-2 gap-0">
                      <div className="relative h-48 bg-slate-100">
                        <Image
                          src={item.before}
                          alt={`${item.description} avant`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute left-3 top-3 rounded-full bg-slate-900/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
                          Avant
                        </div>
                      </div>
                      <div className="relative h-48 bg-slate-100">
                        <Image
                          src={item.after}
                          alt={`${item.description} après`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute left-3 top-3 rounded-full bg-emerald-600/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
                          Après
                        </div>
                      </div>
                    </div>
                    <div className="p-6 bg-white">
                      <p className="text-sm font-medium text-slate-700">{item.description}</p>
                      <p className="text-xs text-blue-600 mt-2">{item.quality}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
