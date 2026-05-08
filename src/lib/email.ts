import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "",
    pass: process.env.EMAIL_PASS || "",
  },
});

export async function sendAdminNotification(appointmentData: any) {
  // If email config is not setup, return gracefully
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("⚠️ Configuration email non trouvée, l'email ne sera pas envoyé.");
    return;
  }

  const mailOptions = {
    from: `"Dr Saouiri Clinique" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER, // The clinic receives this
    subject: `Nouveau Rendez-vous : ${appointmentData.patient.fullName}`,
    html: `
      <div style="font-family: sans-serif; p-padding: 20px;">
        <h2>Nouveau Rendez-vous Confirmé</h2>
        <p><strong>Patient :</strong> ${appointmentData.patient.fullName}</p>
        <p><strong>Téléphone :</strong> ${appointmentData.patient.phoneNumber}</p>
        <p><strong>Service :</strong> ${appointmentData.service}</p>
        <p><strong>Date & Heure :</strong> ${new Date(appointmentData.dateTime).toLocaleString("fr-FR")}</p>
        ${appointmentData.notes ? `<p><strong>Notes :</strong> ${appointmentData.notes}</p>` : ""}
        <br />
        <a href="${process.env.NEXTAUTH_URL || 'https://drsaouiri-vs.vercel.app'}/admin/appointments" style="display:inline-block; padding: 10px 20px; background-color: #2563eb; color: #fff; text-decoration: none; border-radius: 5px;">
          Gérer les rendez-vous
        </a>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Admin notification email sent.");
  } catch (error) {
    console.error("Error sending email:", error);
  }
}
