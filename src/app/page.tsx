import AppointmentForm from "@/components/business/AppointmentForm";
import Faq from "@/components/business/Faq";
import Portfolio from "@/components/business/Portfolio";
import Testimonials from "@/components/business/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex-grow">
      {/* NAV */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-bold">KS<br/><span className="text-sm font-normal">Dr. Kaoutar Saouri</span></div>
          <nav className="space-x-4 hidden md:block">
            <a href="#about" className="text-slate-700 hover:text-blue-600">Services</a>
            <a href="#portfolio" className="text-slate-700 hover:text-blue-600">Portfolio</a>
            <a href="#reviews" className="text-slate-700 hover:text-blue-600">Avis</a>
            <a href="#faq" className="text-slate-700 hover:text-blue-600">FAQ</a>
            <a href="#contact" className="text-slate-700 hover:text-blue-600">Contact</a>
            <a href="#booking" className="text-white bg-blue-600 px-4 py-2 rounded-lg">Prendre Rendez-vous</a>
          </nav>
          <div className="md:hidden">
            <a href="#booking" className="text-white bg-blue-600 px-3 py-2 rounded">Rdv</a>
          </div>
        </div>
      </header>
      {/* 🚀 HERO SECTION */}
      <section className="relative w-full h-[80vh] flex items-center bg-blue-900 text-white">
        <div className="absolute inset-0 z-0 opacity-40">
           {/* Replace src with a real compressed webp later */}
          <div className="w-full h-full bg-slate-800" />
        </div>
        <div className="container mx-auto px-6 z-10 relative">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Cabinet Dentaire Multidisciplinaire <br />
            <span className="text-blue-300">Dr. Kaoutar Saouri</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Chirurgienne Dentiste à Guercif. Expertise en Implantologie, Orthodontie, et Esthétique du Sourire.
          </p>
          <div className="flex gap-4">
            <a href="#booking" className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-lg font-bold transition">Réserver</a>
            <a href="tel:0535676766" className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-lg font-bold transition">Appeler</a>
          </div>
        </div>
      </section>

      {/* KEY VALUE & CTA */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-2xl font-semibold mb-4">Cabinet Multidisciplinaire · Dr. Kaoutar Saouri</h3>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-6">Votre sourire, notre chef-d&apos;oeuvre. Une approche douce et des technologies de pointe.</p>
          <div className="flex items-center justify-center gap-4">
            <a href="#booking" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">Réserver</a>
            <a href="tel:0535676766" className="bg-slate-100 px-6 py-3 rounded-lg">Appeler</a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16" id="about">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Nos Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg text-center shadow-sm">
              <div className="text-4xl">✨</div>
              <h4 className="font-semibold mt-3">Esthétique & Blanchiment</h4>
            </div>
            <div className="bg-white p-6 rounded-lg text-center shadow-sm">
              <div className="text-4xl">🦷</div>
              <h4 className="font-semibold mt-3">Implants & Prothèses</h4>
            </div>
            <div className="bg-white p-6 rounded-lg text-center shadow-sm">
              <div className="text-4xl">🎯</div>
              <h4 className="font-semibold mt-3">Orthodontie Adulte/Enfant</h4>
            </div>
            <div className="bg-white p-6 rounded-lg text-center shadow-sm">
              <div className="text-4xl">🏥</div>
              <h4 className="font-semibold mt-3">Urgences & Soins</h4>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <Portfolio />

      {/* STATS & PROMISE */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="text-4xl font-bold text-blue-600">100% Patients satisfaits</p>
            <p className="mt-4 text-lg text-slate-700">Cabinet Dentaire · Qualité & Esthétique · Résultats durables et naturels</p>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* 👩‍⚕️ ABOUT THE DOCTOR */}
      <section className="py-20" id="about">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/3">
              <div className="aspect-square bg-slate-200 rounded-2xl overflow-hidden relative">
                {/* Image Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                  Portrait Dr. Saouri (.webp)
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Dr. SAOURI Kaoutar</h2>
              <p className="text-lg text-slate-600 mb-6">
                Le Dr Kaoutar Saouri vous accueille dans son cabinet à Guercif, offrant des soins dentaires de la plus haute qualité avec des technologies de pointe.
              </p>
              <ul className="space-y-4 text-slate-700">
                <li className="flex gap-2 items-start">✅ <span>Diplômée en Implantologie de <em>Deutsche Gesellschaft Für Orale Implantologie</em> en Allemagne.</span></li>
                <li className="flex gap-2 items-start">✅ <span>Membre de l&apos;association <em>Deutsche Gesellschaft Für Orale Implantologie</em> en Allemagne.</span></li>
                <li className="flex gap-2 items-start">✅ <span>Certifiée en Implantologie Pratique à l&apos;Institut Européen de Robotique Implantaire en France (Ferrari Technologie).</span></li>
                <li className="flex gap-2 items-start">✅ <span>Certifiée en Esthétique et Conception du Sourire par <em>Lumineers Technologie Robert Charman</em> au Liban.</span></li>
                <li className="flex gap-2 items-start">✅ <span>Certifiée en Orthodontie à Rabat.</span></li>
                <li className="flex gap-2 items-start">✅ <span>Certifiée en Endodontie à Rabat et en Egypte.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Faq />

      {/* CONTACT ACTIONS */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="rounded-3xl bg-white p-8 shadow-xl border border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600 mb-2">Téléphone</p>
                <p className="text-2xl font-bold text-slate-900">0535 67 67 66</p>
                <p className="text-slate-600 mt-2">Appel direct pour réserver ou poser une urgence.</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600 mb-2">WhatsApp</p>
                <p className="text-2xl font-bold text-slate-900">0661 24 43 30</p>
                <p className="text-slate-600 mt-2">Réponse rapide pour les infos pratiques.</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600 mb-2">Adresse</p>
                <p className="text-lg font-semibold text-slate-900">Angle av. My Hassan et rue Beni Marine</p>
                <p className="text-slate-600 mt-2">Imm Hassan Oulad Rifia, Guercif 35100</p>
              </div>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="tel:0535676766" className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700">
                Appeler maintenant
              </a>
              <a href="https://wa.me/212661244330" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600">
                Ouvrir WhatsApp
              </a>
              <a href="#booking" className="inline-flex items-center justify-center rounded-xl bg-slate-100 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-200">
                Demander un rendez-vous
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 📅 BOOKING FORM SECTION */}
      <section className="py-20 bg-white" id="booking">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-8">Demander un Rendez-vous</h2>
          <AppointmentForm />
        </div>
      </section>

      {/* 📍 GOOGLE MAPS SECTION */}
      <section className="py-12 bg-slate-100" id="contact">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Notre Adresse à Guercif</h2>
          <div className="w-full rounded-2xl overflow-hidden shadow-lg h-[450px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3298.9321121322896!2d-3.349895024276127!3d34.22475177309254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd9d9364febf881b%3A0x25a332db0a5af108!2sCabinet%20Dentaire%20Multidisciplinaire%20Dr.%20Kaoutar%20Saouri%20Chirurgienne%20Dentiste!5e0!3m2!1sfr!2sma!4v1777643339577!5m2!1sfr!2sma" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="mt-8 text-center space-y-2 text-slate-700">
            <p><strong>Adresse:</strong> Angle av. My Hassan et rue Beni Marine. Imm Hassan Oulad Rifia, Guercif 35100</p>
            <p><strong>Téléphone:</strong> <a href="tel:0535676766" className="text-blue-600">0535 67 67 66</a></p>
            <p><strong>WhatsApp:</strong> <a href="https://wa.me/212661244330" className="text-green-600">0661244330</a></p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between">
          <div>
            <div className="font-bold">KS</div>
            <div className="text-sm text-slate-600">Dr. Kaoutar Saouri — Cabinet Dentaire Multidisciplinaire</div>
          </div>
          <div className="text-sm text-slate-600 text-center">Votre santé bucco-dentaire est notre priorité. Des soins de qualité dans un environnement moderne et apaisant.</div>
          <div>
            <a href="#booking" className="text-white bg-blue-600 px-4 py-2 rounded">Réserver</a>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/212661244330"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-300 transition hover:bg-emerald-600"
      >
        WhatsApp
      </a>
    </main>
  );
}