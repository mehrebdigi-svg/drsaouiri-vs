import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminPatientsPage() {
  const patients = await prisma.patient.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      appointments: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-900 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-6xl rounded-3xl bg-white shadow-sm ring-1 ring-zinc-200">
        <div className="border-b border-zinc-200 px-6 py-5">
          <h1 className="text-2xl font-semibold tracking-tight">Patients</h1>
          <p className="mt-1 text-sm text-zinc-500">Derniers patients enregistres avec nombre de rendez-vous.</p>
        </div>

        {patients.length === 0 ? (
          <div className="px-6 py-16 text-center text-zinc-500">Aucun patient pour le moment.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
              <thead className="bg-zinc-50 text-xs uppercase tracking-[0.2em] text-zinc-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Nom</th>
                  <th className="px-6 py-4 font-medium">Telephone</th>
                  <th className="px-6 py-4 font-medium">Email</th>
                  <th className="px-6 py-4 font-medium">Rendez-vous</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {patients.map((patient) => (
                  <tr key={patient.id}>
                    <td className="px-6 py-4 font-medium text-zinc-900">{patient.fullName}</td>
                    <td className="px-6 py-4 text-zinc-700">{patient.phoneNumber}</td>
                    <td className="px-6 py-4 text-zinc-500">{patient.email ?? "Aucun"}</td>
                    <td className="px-6 py-4 text-zinc-700">{patient.appointments.length}</td>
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
