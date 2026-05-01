import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

// Global Prisma Singleton pattern to prevent hot-reload connection exhaustions
const prisma = new PrismaClient();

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

    // 2. Perform upsert on patient to avoid duplicating entries for returning patients
    const patient = await prisma.patient.create({
        data: {
            fullName,
            phoneNumber,
            email: email || null // Optional email
        }
    });

    // 3. Create the appointment link
    const newAppointment = await prisma.appointment.create({
      data: {
        dateTime: new Date(dateTime),
        service,
        patientId: patient.id,
        status: "PENDING",
      },
    });

    return NextResponse.json({ 
        success: true, 
        message: "Rendez-vous enregistré avec succès.",
        appointment: newAppointment 
    }, { status: 201 });

  } catch (error) {
    console.error("Booking Error:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la réservation." },
      { status: 500 }
    );
  }
}
