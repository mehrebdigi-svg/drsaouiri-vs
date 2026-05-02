import { prisma } from "@/lib/prisma";

type PatientsPageProps = {
  searchParams?: {
    q?: string;
  };
};

export default async function PatientsPage({ searchParams }: PatientsPageProps) {
  const q = searchParams?.q?.trim() ?? "";

  const patients = await prisma.patient.findMany({
    include: { appointments: true },
    orderBy: { createdAt: "desc" },
    where: q
      ? {
          OR: [
            { fullName: { contains: q, mode: "insensitive" } },
            { phoneNumber: { contains: q, mode: "insensitive" } },
            { email: { contains: q, mode: "insensitive" } },
          ],
        }
      : undefined,
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Patients</h1>
          <p className="text-slate-500 text-sm">Recherche par nom, téléphone ou email.</p>
        </div>
        <form className="flex gap-3" action="/admin/patients" method="get">
          <input
            name="q"
            defaultValue={q}
            placeholder="Rechercher un patient..."
            className="w-full md:w-72 px-4 py-2 rounded-lg border border-slate-300"
          />
          <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">
            Filtrer
          </button>
        </form>
      </div>
      {patients.length === 0 ? (
        <p className="text-slate-600">Aucun patient trouvé.</p>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-auto">
          <ul>
            {patients.map((p) => (
              <li key={p.id} className="p-4 border-b flex items-center justify-between">
                <div>
                  <div className="font-semibold">{p.fullName}</div>
                  <div className="text-sm text-slate-500">{p.phoneNumber} {p.email ? `· ${p.email}` : ""}</div>
                </div>
                <div className="text-sm text-slate-700">Rendez-vous: {p.appointments?.length ?? 0}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
