const faqs = [
  {
    question: "Comment prendre rendez-vous ?",
    answer: "Vous pouvez réserver via le formulaire, appeler directement le cabinet ou envoyer un message WhatsApp pour une réponse rapide."
  },
  {
    question: "Est-ce que vous prenez les urgences dentaires ?",
    answer: "Oui, le cabinet reçoit aussi les urgences selon les disponibilités. Le plus simple est d'appeler dès que possible pour vérifier le créneau le plus proche."
  },
  {
    question: "Quels sont les principaux soins proposés ?",
    answer: "Implantologie, orthodontie, esthétique du sourire, blanchiment, endodontie, prothèses et soins généraux."
  },
  {
    question: "Le cabinet est-il facile à trouver ?",
    answer: "Oui, il est situé à Guercif, Angle av. My Hassan et rue Beni Marine, Imm Hassan Oulad Rifia. La carte est affichée juste en dessous."
  }
];

export default function Faq() {
  return (
    <section className="py-20 bg-white" id="faq">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 mb-3">Questions fréquentes</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Réponses rapides</h2>
          <p className="text-slate-600 text-lg">
            Les questions qui reviennent le plus souvent avant un rendez-vous.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm open:bg-white">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-slate-900">
                <span>{faq.question}</span>
                <span className="text-blue-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-slate-600 leading-7">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a href="#booking" className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700">
            Poser une question ou réserver
          </a>
        </div>
      </div>
    </section>
  );
}
