import { prisma } from "@/lib/prisma";

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-rose-100 text-rose-800",
  COMPLETED: "bg-sky-100 text-sky-800",
};

type AppointmentsPageProps = {
  searchParams?: {
    q?: string;
    status?: string;
  };
};

export default async function AppointmentsPage({ searchParams }: AppointmentsPageProps) {
  const q = searchParams?.q?.trim() ?? "";
  const status = searchParams?.status?.trim() ?? "";

  const appointments = await prisma.appointment.findMany({
    include: { patient: true },
    orderBy: { dateTime: "desc" },
    where: {
      ...(status ? { status: status as any } : {}),
      ...(q
        ? {
            OR: [
              { service: { contains: q, mode: "insensitive" } },
              { patient: { fullName: { contains: q, mode: "insensitive" } } },
              { patient: { phoneNumber: { contains: q, mode: "insensitive" } } },
            ],
          }
        : {}),
    },
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Rendez-vous</h1>
          <p className="text-slate-500 text-sm">Recherche par patient, téléphone ou service.</p>
        </div>
        <form className="flex flex-col md:flex-row gap-3" action="/admin/appointments" method="get">
          <input
            name="q"
            defaultValue={q}
            placeholder="Rechercher..."
            className="w-full md:w-64 px-4 py-2 rounded-lg border border-slate-300"
          />
          <select name="status" defaultValue={status} className="w-full md:w-48 px-4 py-2 rounded-lg border border-slate-300">
            <option value="">Tous les statuts</option>
            <option value="PENDING">PENDING</option>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="CANCELLED">CANCELLED</option>
            <option value="COMPLETED">COMPLETED</option>
          </select>
          <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">
            Filtrer
          </button>
        </form>
      </div>
      {appointments.length === 0 ? (
        <p className="text-slate-600">Aucun rendez-vous enregistré.</p>
      ) : (
        <div className="overflow-auto bg-white rounded-lg shadow-sm border border-slate-200">
          <table className="w-full text-left table-auto">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-4">Patient</th>
                <th className="p-4">Service</th>
                <th className="p-4">Date & Heure</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id} className="border-t">
                  <td className="p-4">
                    <div className="font-semibold">{a.patient?.fullName}</div>
                    <div className="text-sm text-slate-500">{a.patient?.phoneNumber}</div>
                  </td>
                  <td className="p-4">{a.service}</td>
                  <td className="p-4">{new Date(a.dateTime).toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[a.status] ?? "bg-slate-100 text-slate-800"}`}>
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
