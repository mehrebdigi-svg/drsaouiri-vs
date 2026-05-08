"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface AppointmentActionsProps {
  id: string;
  status: string;
}

export default function AppointmentActions({ id, status }: AppointmentActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const updateStatus = async (newStatus: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const deleteAppointment = async () => {
    if (!confirm("Voulez-vous vraiment supprimer ce rendez-vous ?")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-2 text-xs font-semibold">
      {status === "PENDING" && (
        <button
          disabled={loading}
          onClick={() => updateStatus("CONFIRMED")}
          className="rounded bg-green-100 px-2 py-1 text-green-800 hover:bg-green-200 transition"
        >
          Confirmer
        </button>
      )}
      {status !== "CANCELLED" && (
        <button
          disabled={loading}
          onClick={() => updateStatus("CANCELLED")}
          className="rounded bg-orange-100 px-2 py-1 text-orange-800 hover:bg-orange-200 transition"
        >
          Annuler
        </button>
      )}
      <button
        disabled={loading}
        onClick={deleteAppointment}
        className="rounded bg-red-100 px-2 py-1 text-red-800 hover:bg-red-200 transition"
      >
        Supprimer
      </button>
    </div>
  );
}
