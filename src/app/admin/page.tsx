import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

type AppointmentWithPatient = Prisma.AppointmentGetPayload<{
  include: { patient: true };
}>;

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);
}

function statusClass(status: string) {
  switch (status) {
    case "CONFIRMED":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    case "CANCELLED":
      return "bg-rose-50 text-rose-700 ring-rose-200";
    case "COMPLETED":
      return "bg-slate-100 text-slate-700 ring-slate-200";
    default:
      return "bg-amber-50 text-amber-700 ring-amber-200";
  }
}

export default async function AdminPage() {
  let appointments: AppointmentWithPatient[] = [];
  let loadError: string | null = null;

  try {
    appointments = await prisma.appointment.findMany({
      orderBy: { createdAt: "desc" },
      include: { patient: true },
    });
  } catch (error) {
    console.error("Admin reservations load error:", error);
    loadError = "Connexion base de donnees indisponible.";
  }

  const total = appointments.length;
  const pending = appointments.filter((appointment) => appointment.status === "PENDING").length;
  const confirmed = appointments.filter((appointment) => appointment.status === "CONFIRMED").length;

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-900 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-zinc-200">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-600">
            Admin Reservations
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Reservations reçues
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600 sm:text-base">
            Toutes les nouvelles réservations arrivent ici avec les infos patient, service et horaire.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">Total</div>
              <div className="mt-2 text-2xl font-semibold">{total}</div>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">En attente</div>
              <div className="mt-2 text-2xl font-semibold">{pending}</div>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">Confirmées</div>
              <div className="mt-2 text-2xl font-semibold">{confirmed}</div>
            </div>
          </div>
        </header>

        <section className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-zinc-200">
          <div className="border-b border-zinc-200 px-6 py-4">
            <h2 className="text-lg font-semibold">Liste des rendez-vous</h2>
          </div>

          {loadError ? (
            <div className="px-6 py-16 text-center text-rose-600">{loadError}</div>
          ) : null}

          {!loadError && appointments.length === 0 ? (
            <div className="px-6 py-16 text-center text-zinc-500">
              Aucun rendez-vous pour le moment.
            </div>
          ) : null}

          {!loadError && appointments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase tracking-[0.2em] text-zinc-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">Patient</th>
                    <th className="px-6 py-4 font-medium">Contact</th>
                    <th className="px-6 py-4 font-medium">Service</th>
                    <th className="px-6 py-4 font-medium">Date & heure</th>
                    <th className="px-6 py-4 font-medium">Statut</th>
                    <th className="px-6 py-4 font-medium">Créé le</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {appointments.map((appointment) => (
                    <tr key={appointment.id} className="align-top">
                      <td className="px-6 py-4 font-medium text-zinc-900">
                        <div>{appointment.patient.fullName}</div>
                        <div className="mt-1 text-xs font-normal text-zinc-500">
                          ID patient: {appointment.patient.id.slice(0, 8)}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-zinc-600">
                        <div>{appointment.patient.phoneNumber}</div>
                        <div className="mt-1 text-xs text-zinc-500">
                          {appointment.patient.email ?? "Aucun email"}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-zinc-700">{appointment.service}</td>
                      <td className="px-6 py-4 text-zinc-700">{formatDate(appointment.dateTime)}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusClass(
                            appointment.status
                          )}`}
                        >
                          {appointment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-zinc-500">
                        {formatDate(appointment.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}