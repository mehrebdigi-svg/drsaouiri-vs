import { prisma } from "@/lib/prisma";
import AppointmentActions from "@/components/admin/AppointmentActions";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "short",
    timeStyle: "medium",
  }).format(value);
}

export default async function AdminAppointmentsPage() {
  const appointments = await prisma.appointment.findMany({
    orderBy: { createdAt: "desc" },
    include: { patient: true },
  });

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-900 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-6xl rounded-3xl bg-white shadow-sm ring-1 ring-zinc-200">
        <div className="border-b border-zinc-200 px-6 py-5">
          <h1 className="text-2xl font-semibold tracking-tight">Rendez-vous</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Liste en temps reel des reservations enregistrees.
          </p>
        </div>

        {appointments.length === 0 ? (
          <div className="px-6 py-16 text-center text-zinc-500">Aucun rendez-vous pour le moment.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
              <thead className="bg-zinc-50 text-xs uppercase tracking-[0.2em] text-zinc-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Patient</th>
                  <th className="px-6 py-4 font-medium">Service</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Statut</th>
                  <th className="px-6 py-4 font-medium">Creation</th>
                  <th className="px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td className="px-6 py-4">
                      <div className="font-medium text-zinc-900">{appointment.patient.fullName}</div>
                      <div className="text-xs text-zinc-500">{appointment.patient.phoneNumber}</div>
                    </td>
                    <td className="px-6 py-4 text-zinc-700">{appointment.service}</td>
                    <td className="px-6 py-4 text-zinc-700">{formatDate(appointment.dateTime)}</td>
                    <td className="px-6 py-4 text-zinc-700">{appointment.status}</td>
                    <td className="px-6 py-4 text-zinc-500">{formatDate(appointment.createdAt)}</td>
                    <td className="px-6 py-4">
                      <AppointmentActions id={appointment.id} status={appointment.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
