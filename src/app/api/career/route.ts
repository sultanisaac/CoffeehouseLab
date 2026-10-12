import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const position = formData.get("position") as string;
    const cvFile = formData.get("cvFile") as File;
    const message = formData.get("message") as string;

    if (!name || !phone || !position || !cvFile) {
      return NextResponse.json({ error: "Semua kolom wajib diisi (termasuk CV)" }, { status: 400 });
    }

    // Basic size check (5MB)
    if (cvFile.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "Ukuran file CV maksimal 5MB" }, { status: 400 });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const toEmail = process.env.HR_EMAIL_TO || emailUser || "hr@freenowbakery.com";

    if (!emailUser || !emailPass) {
      console.warn("[CAREER] EMAIL_USER or EMAIL_PASS not set, logging instead");
      console.log(`New application from ${name} for ${position}. CV File: ${cvFile.name}`);
      return NextResponse.json({ ok: true });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const mailOptions: any = {
      from: `"FreeNow Career" <${emailUser}>`,
      to: toEmail,
      subject: `[Lamaran] ${position} - ${name}`,
      html: `
        <h2>Lamaran Baru: ${position}</h2>
        <p><strong>Nama:</strong> ${name}</p>
        <p><strong>WhatsApp:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email || "-"}</p>
        <p><strong>Pesan Singkat:</strong></p>
        <p>${message ? message.replace(/\n/g, "<br>") : "-"}</p>
        <p><em>File CV/Portofolio terlampir pada email ini.</em></p>
      `,
    };

    if (cvFile && cvFile.size > 0) {
      const buffer = Buffer.from(await cvFile.arrayBuffer());
      mailOptions.attachments = [
        {
          filename: cvFile.name,
          content: buffer,
        },
      ];
    }

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[CAREER API]", error);
    return NextResponse.json({ error: "Gagal mengirim lamaran. Coba lagi nanti." }, { status: 500 });
  }
}
