import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [appointments, appointmentsToday, pendingCount, patientsCount] = await Promise.all([
    prisma.appointment.findMany({
      orderBy: { dateTime: "asc" },
      take: 10,
      include: {
        patient: {
          select: {
            fullName: true,
            phoneNumber: true,
          },
        },
      },
    }),
    prisma.appointment.count({
      where: {
        dateTime: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lt: new Date(new Date().setHours(23, 59, 59, 999)),
        },
      },
    }),
    prisma.appointment.count({ where: { status: "PENDING" } }),
    prisma.patient.count(),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-slate-800">Tableau de Bord Administrateur</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-slate-500 font-semibold text-sm">Rendez-vous Aujourd'hui</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">{appointmentsToday}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-slate-500 font-semibold text-sm">En Attente</h2>
          <p className="text-3xl font-bold text-orange-500 mt-2">{pendingCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-slate-500 font-semibold text-sm">Total Patients</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">{patientsCount}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800">Demandes Récentes</h2>
        </div>
        {appointments.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-600 text-lg">Aucun rendez-vous pour le moment.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{appointment.patient.fullName}</p>
                  <p className="text-sm text-slate-500">{appointment.patient.phoneNumber}</p>
                </div>
                <div>
                  <p className="text-slate-700">{appointment.service}</p>
                  <p className="text-sm text-slate-500">
                    {new Date(appointment.dateTime).toLocaleString("fr-MA")}
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 w-fit">
                  {appointment.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
