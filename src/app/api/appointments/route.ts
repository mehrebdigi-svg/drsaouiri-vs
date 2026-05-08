import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendAdminNotification } from "@/lib/email";

export async function GET() {
  try {
    const appointments = await prisma.appointment.findMany({
      orderBy: { createdAt: "desc" },
      include: { patient: true },
    });

    return NextResponse.json({ success: true, appointments }, { status: 200 });
  } catch (error) {
    console.error("Appointments GET Error:", error);
    return NextResponse.json(
      { error: "Impossible de charger les rendez-vous." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, phoneNumber, email, service, dateTime } = body;

    // 1. Basic validation
    if (!fullName || !phoneNumber || !service || !dateTime) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      );
    }

    // 2. Create the patient record for the incoming reservation
    const patient = await prisma.patient.create({
      data: {
        fullName,
        phoneNumber,
        email: email || null,
      },
    });

    // 3. Create the appointment link
    const newAppointment = await prisma.appointment.create({
      data: {
        dateTime: new Date(dateTime),
        service,
        patientId: patient.id,
        status: "PENDING",
      },
      include: {
        patient: true
      }
    });

    // 4. Send email notification asynchronously (don't await strictly to not block the request, or await if you want safety)
    sendAdminNotification(newAppointment).catch(console.error);

    return NextResponse.json(
      {
        success: true,
        message: "Rendez-vous enregistré avec succès.",
        appointment: newAppointment,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Booking Error:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la réservation." },
      { status: 500 }
    );
  }
}
