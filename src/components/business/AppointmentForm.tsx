"use client";

import { useState } from "react";

export default function AppointmentForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const payload = {
        fullName: formData.get("fullName"),
        phoneNumber: formData.get("phoneNumber"),
        service: formData.get("service"),
        dateTime: formData.get("dateTime"),
    };

    try {
        const res = await fetch("/api/appointments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (res.ok) {
            setSuccess(true);
            (e.target as HTMLFormElement).reset();
        } else {
            const data = await res.json();
            setError(data.error || "Erreur lors de la soumission");
        }
    } catch (err) {
        setError("Problème de connexion au serveur.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <form className="max-w-2xl mx-auto space-y-6 text-left" onSubmit={handleSubmit}>
      {success && (
          <div className="p-4 bg-green-100 text-green-800 rounded-lg font-medium text-center">
              Merci ! Votre demande de rendez-vous a bien été enregistrée. Nous vous contacterons très bientôt pour confirmation.
          </div>
      )}
      {error && (
          <div className="p-4 bg-red-100 text-red-800 rounded-lg font-medium text-center">
              {error}
          </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700">Nom Complet</label>
          <input name="fullName" type="text" className="mt-1 w-full p-3 border border-slate-300 rounded-lg shadow-sm" placeholder="Votre nom" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Téléphone</label>
          <input name="phoneNumber" type="tel" className="mt-1 w-full p-3 border border-slate-300 rounded-lg shadow-sm" placeholder="ex: 06... ou 05..." required />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Service Souhaité</label>
        <select name="service" className="mt-1 w-full p-3 border border-slate-300 rounded-lg shadow-sm" required>
          <option>Consultation Générale</option>
          <option>Implantologie</option>
          <option>Orthodontie</option>
          <option>Esthétique du Sourire (Lumineers)</option>
          <option>Endodontie</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Date Préférée</label>
        <input name="dateTime" type="datetime-local" className="mt-1 w-full p-3 border border-slate-300 rounded-lg shadow-sm" required />
      </div>
      <button 
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 rounded-lg shadow-md transition"
      >
        {loading ? "Enregistrement en cours..." : "Confirmer la demande"}
      </button>
    </form>
  );
}
