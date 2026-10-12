import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const position = formData.get("position") as string;
    const coverLetter = formData.get("coverLetter") as string;
    const cvFile = formData.get("cv") as File | null;

    if (!name || !email || !phone || !position || !coverLetter || !cvFile) {
      return NextResponse.json({ error: "Semua field harus diisi termasuk CV" }, { status: 400 });
    }

    // Convert the File object to a Buffer for Nodemailer
    const arrayBuffer = await cvFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const hrEmail = process.env.HR_EMAIL || emailUser || "hr@freenowbakery.com";

    if (!emailUser || !emailPass) {
      console.warn("[CAREER] EMAIL_USER or EMAIL_PASS not set, logging instead");
      return NextResponse.json({ ok: true, simulated: true });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // 1. Send Email to HR
    const hrHtml = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notifikasi Lamaran Baru - FreeNow Bakery</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5F7FB;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F5F7FB; padding: 40px 0; margin: 0; width: 100%;">
        <tr>
            <td align="center" style="padding: 0 10px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(54, 35, 33, 0.08); font-family: 'Outfit', 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 0 auto; max-width: 600px;">
                    <tr>
                        <td align="center" style="padding: 40px 40px 10px 40px;">
                            <img src="https://placehold.co/400x100/362321/C8A36E?text=FreeNow+Bakery" alt="FreeNow Bakery & Ice Cream" width="200" style="display: block; border: 0; max-width: 100%; border-radius: 8px;">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 30px 40px 40px 40px;">
                            <h1 style="color: #362321; font-size: 24px; font-weight: 700; margin: 0 0 25px 0; text-align: center;">Notifikasi Lamaran Baru</h1>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 15px 0;">Halo Tim HR FreeNow Bakery,</p>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 30px 0;">Anda telah menerima lamaran pekerjaan baru melalui website. Berikut adalah rincian lamaran yang masuk:</p>
                            <h2 style="color: #362321; font-size: 16px; font-weight: 700; margin: 0 0 12px 0; text-transform: uppercase; letter-spacing: 1px;">Informasi Pelamar</h2>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F8F3E8; border-radius: 12px; margin-bottom: 30px;">
                                <tr>
                                    <td style="padding: 20px;">
                                        <p style="color: #362321; font-size: 15px; margin: 0 0 12px 0;"><strong>Posisi yang Dilamar:</strong> <span style="color: #A60A0C; font-weight: 600;">${position}</span></p>
                                        <p style="color: #362321; font-size: 15px; margin: 0 0 12px 0;"><strong>Nama Lengkap:</strong> <span style="color: #5a3b38;">${name}</span></p>
                                        <p style="color: #362321; font-size: 15px; margin: 0 0 12px 0;"><strong>Email:</strong> <span style="color: #5a3b38;">${email}</span></p>
                                        <p style="color: #362321; font-size: 15px; margin: 0;"><strong>Nomor WhatsApp:</strong> <span style="color: #5a3b38;">${phone}</span></p>
                                    </td>
                                </tr>
                            </table>
                            <h2 style="color: #362321; font-size: 16px; font-weight: 700; margin: 0 0 12px 0; text-transform: uppercase; letter-spacing: 1px;">Surat Lamaran Singkat</h2>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 30px;">
                                <tr>
                                    <td style="border-left: 4px solid #C8A36E; padding-left: 16px;">
                                        <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; font-style: italic; margin: 0;">"${coverLetter.replace(/\n/g, "<br>")}"</p>
                                    </td>
                                </tr>
                            </table>
                            <h2 style="color: #362321; font-size: 16px; font-weight: 700; margin: 0 0 12px 0; text-transform: uppercase; letter-spacing: 1px;">Dokumen Terlampir</h2>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 30px 0;">Curriculum Vitae (CV) pelamar telah dilampirkan pada email ini dalam format PDF.</p>
                            <hr style="border: none; border-top: 1px solid rgba(200, 163, 110, 0.3); margin: 30px 0;" />
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 25px 0;">Silakan tinjau profil pelamar dan hubungi kandidat melalui email atau WhatsApp jika memenuhi kualifikasi yang dibutuhkan.</p>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0;">Salam Hangat,<br/><strong style="color: #362321;">Sistem Karir FreeNow Bakery & Ice Cream</strong></p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="background-color: #362321; padding: 30px 40px;">
                            <p style="color: #F8F3E8; font-size: 13px; line-height: 1.5; margin: 0;">
                                <strong style="color: #C8A36E;">FreeNow Bakery & Ice Cream</strong><br/>Jl. Sunu Komp. Unhas No. 154, Makassar, Sulawesi Selatan, Indonesia<br/>© 2026 FreeNow Bakery. All rights reserved.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    // 2. Send Email to Applicant
    const applicantHtml = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Konfirmasi Lamaran Pekerjaan - FreeNow Bakery</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5F7FB;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F5F7FB; padding: 40px 0; margin: 0; width: 100%;">
        <tr>
            <td align="center" style="padding: 0 10px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(54, 35, 33, 0.08); font-family: 'Outfit', 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 0 auto; max-width: 600px;">
                    <tr>
                        <td align="center" style="padding: 40px 40px 10px 40px;">
                            <img src="https://placehold.co/400x100/362321/C8A36E?text=FreeNow+Bakery" alt="FreeNow Bakery & Ice Cream" width="200" style="display: block; border: 0; max-width: 100%; border-radius: 8px;">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 30px 40px 40px 40px;">
                            <h1 style="color: #362321; font-size: 24px; font-weight: 700; margin: 0 0 25px 0; text-align: center;">Terima Kasih Atas Lamaran Anda!</h1>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 15px 0;">Halo <strong style="color: #362321;">${name}</strong>,</p>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 15px 0;">Email ini merupakan konfirmasi bahwa kami telah menerima aplikasi lamaran Anda untuk posisi <strong style="color: #A60A0C;">${position}</strong>.</p>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F8F3E8; border-radius: 12px; margin-bottom: 25px;">
                                <tr>
                                    <td style="padding: 20px;">
                                        <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0;">Tim kami akan segera meninjau profil dan pengalaman Anda. Apabila kualifikasi Anda sesuai dengan kebutuhan tim kami saat ini, kami akan menghubungi Anda secara langsung dalam waktu maksimal <strong>7-14 hari kerja</strong> untuk mengatur jadwal wawancara.</p>
                                    </td>
                                </tr>
                            </table>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 30px 0;">Terima kasih telah memilih FreeNow Bakery & Ice Cream sebagai bagian dari perjalanan karir Anda. Semoga hari Anda menyenangkan!</p>
                            <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto 35px auto;">
                                <tr>
                                    <td align="center" bgcolor="#A60A0C" style="border-radius: 12px;">
                                        <a href="https://freenow-bakeryicecream.vercel.app/career" target="_blank" style="display: inline-block; padding: 14px 28px; color: #FFFFFF; font-size: 15px; font-weight: 600; text-decoration: none;">Lihat Lowongan Lainnya</a>
                                    </td>
                                </tr>
                            </table>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0;">Salam Hangat,<br/><strong style="color: #362321;">Tim Recruitment</strong><br/>FreeNow Bakery & Ice Cream</p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="background-color: #362321; padding: 30px 40px;">
                            <p style="color: #F8F3E8; font-size: 13px; line-height: 1.5; margin: 0;">
                                <strong style="color: #C8A36E;">FreeNow Bakery & Ice Cream</strong><br/>Jl. Sunu Komp. Unhas No. 154, Makassar, Sulawesi Selatan, Indonesia<br/>© 2026 FreeNow Bakery. All rights reserved.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    // Send both emails concurrently
    await Promise.all([
      // Email to HR (with attachment)
      transporter.sendMail({
        from: `"FreeNow Careers" <${emailUser}>`,
        to: hrEmail,
        subject: `Lamaran Baru: ${position} - ${name}`,
        html: hrHtml,
        attachments: [
          {
            filename: cvFile.name || "CV_Applicant.pdf",
            content: buffer,
            contentType: cvFile.type || "application/pdf"
          }
        ]
      }),
      // Email to Applicant (without attachment)
      transporter.sendMail({
        from: `"FreeNow Bakery & Ice Cream" <${emailUser}>`,
        to: email, // Applicant's email
        subject: `Terima Kasih Atas Lamaran Anda - FreeNow Bakery & Ice Cream`,
        html: applicantHtml,
      })
    ]);

    return NextResponse.json({ ok: true, message: "Lamaran berhasil dikirim" });
  } catch (error) {
    console.error("[CAREER APPLY API]", error);
    return NextResponse.json({ error: "Gagal mengirim lamaran. Silakan coba lagi nanti." }, { status: 500 });
  }
}
