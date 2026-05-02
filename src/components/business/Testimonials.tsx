const testimonials = [
  {
    name: "Nadia B.",
    service: "Implantologie",
    rating: 5,
    text: "L'accueil était rassurant et le résultat très naturel. Le suivi est sérieux et l'équipe prend vraiment le temps d'expliquer chaque étape."
  },
  {
    name: "Yassine M.",
    service: "Orthodontie",
    rating: 5,
    text: "J'ai apprécié la douceur du traitement et la qualité des conseils. Le cabinet est propre, moderne et très professionnel."
  },
  {
    name: "Samira K.",
    service: "Esthétique du sourire",
    rating: 5,
    text: "Le résultat du blanchiment a dépassé mes attentes. Le sourire reste naturel et le rendez-vous a été rapide et bien organisé."
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50" id="reviews">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 mb-3">Avis patients</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Ce que disent les patients</h2>
          <p className="text-slate-600 text-lg">
            Des retours simples et concrets qui montrent l&apos;expérience au cabinet, du premier contact jusqu&apos;au suivi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-3xl bg-white p-6 shadow-lg border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-slate-900">{testimonial.name}</h3>
                  <p className="text-sm text-slate-500">{testimonial.service}</p>
                </div>
                <div className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-600">
                  {'★'.repeat(testimonial.rating)}
                </div>
              </div>
              <p className="text-slate-600 leading-7">{testimonial.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
            <p className="text-3xl font-bold text-blue-600">+10 ans</p>
            <p className="text-sm text-slate-600 mt-1">d&apos;expérience clinique</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
            <p className="text-3xl font-bold text-blue-600">4.9/5</p>
            <p className="text-sm text-slate-600 mt-1">satisfaction moyenne</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
            <p className="text-3xl font-bold text-blue-600">Rapide</p>
            <p className="text-sm text-slate-600 mt-1">prise en charge et suivi</p>
          </div>
        </div>
      </div>
    </section>
  );
}
