import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const toEmail = process.env.CONTACT_EMAIL_TO || emailUser || "freenow@example.com";

    if (!emailUser || !emailPass) {
      console.warn("[CONTACT] EMAIL_USER or EMAIL_PASS not set, logging instead");
      console.log(`New contact message from ${name} (${email}): ${message}`);
      return NextResponse.json({ ok: true });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const dateStr = new Date().toLocaleString("id-ID", { timeZone: "Asia/Makassar" });

    // 1. Email ke Admin
    await transporter.sendMail({
      from: `"FreeNow Website" <${emailUser}>`,
      to: toEmail,
      subject: `📩 Pesan Baru dari Kontak Web: ${name}`,
      replyTo: email,
      html: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notifikasi Pesan Baru - FreeNow Bakery</title>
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
                            <h1 style="color: #362321; font-size: 24px; font-weight: 700; margin: 0 0 25px 0; text-align: center;">Notifikasi Pesan Kontak Baru</h1>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 15px 0;">Halo <strong style="color: #362321;">Tim Admin</strong>,</p>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 30px 0;">Ada pesan baru yang masuk melalui halaman Kontak di website FreeNow Bakery & Ice Cream. Berikut adalah detailnya:</p>
                            <h2 style="color: #362321; font-size: 16px; font-weight: 700; margin: 0 0 12px 0; text-transform: uppercase; letter-spacing: 1px;">Detail Pengirim</h2>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F8F3E8; border-radius: 12px; margin-bottom: 30px;">
                                <tr>
                                    <td style="padding: 20px;">
                                        <p style="color: #362321; font-size: 15px; margin: 0 0 12px 0;"><strong>Nama Pengirim:</strong> <span style="color: #5a3b38;">${name}</span></p>
                                        <p style="color: #362321; font-size: 15px; margin: 0 0 12px 0;"><strong>Email:</strong> <span style="color: #5a3b38;">${email}</span></p>
                                        <p style="color: #362321; font-size: 15px; margin: 0;"><strong>Waktu Dikirim:</strong> <span style="color: #5a3b38;">${dateStr}</span></p>
                                    </td>
                                </tr>
                            </table>
                            <h2 style="color: #362321; font-size: 16px; font-weight: 700; margin: 0 0 12px 0; text-transform: uppercase; letter-spacing: 1px;">Isi Pesan</h2>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 30px;">
                                <tr>
                                    <td style="border-left: 4px solid #C8A36E; padding-left: 16px;">
                                        <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; font-style: italic; margin: 0;">"${message.replace(/\n/g, "<br>")}"</p>
                                    </td>
                                </tr>
                            </table>
                            <hr style="border: none; border-top: 1px solid rgba(200, 163, 110, 0.3); margin: 30px 0;" />
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 25px 0;">Silakan balas langsung ke email <strong style="color: #362321;">${email}</strong> untuk menanggapi pertanyaan ini.</p>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0;">Salam,<br/><strong style="color: #362321;">Sistem Website FreeNow Bakery</strong></p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="background-color: #362321; padding: 30px 40px;">
                            <p style="color: #F8F3E8; font-size: 13px; line-height: 1.5; margin: 0;">
                                <strong style="color: #C8A36E;">FreeNow Bakery & Ice Cream</strong><br/>
                                Jl. Sunu Komp. Unhas No. 154, Makassar, Sulawesi Selatan, Indonesia<br/>
                                © 2026 FreeNow Bakery. All rights reserved.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`,
    });

    // 2. Email ke Customer (Auto-reply)
    await transporter.sendMail({
      from: `"FreeNow Bakery & Ice Cream" <${emailUser}>`,
      to: email,
      subject: `Terima kasih telah menyapa FreeNow Bakery & Ice Cream! 🥐`,
      html: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Terima Kasih Telah Menghubungi FreeNow Bakery - FreeNow Bakery</title>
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
                            <h1 style="color: #362321; font-size: 24px; font-weight: 700; margin: 0 0 25px 0; text-align: center;">Pesan Kamu Telah Diterima</h1>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 15px 0;">Halo <strong style="color: #362321;">${name}</strong>,</p>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 15px 0;">Terima kasih telah menghubungi FreeNow Bakery & Ice Cream! Pesan kamu sudah berhasil masuk ke sistem kami.</p>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F8F3E8; border-radius: 12px; margin-bottom: 25px;">
                                <tr>
                                    <td style="padding: 20px;">
                                        <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0;">Tim kami akan segera membaca pesanmu dan membalasnya dalam waktu <strong>1x24 jam di hari kerja</strong>. Jika ada informasi tambahan yang ingin disampaikan, kamu bisa langsung membalas email ini ya.</p>
                                    </td>
                                </tr>
                            </table>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 30px 0;">Sambil menunggu, jangan lupa kunjungi FreeNow Bakery untuk melihat aneka pastry hangat dan es krim premium kami hari ini.</p>
                            <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto 35px auto;">
                                <tr>
                                    <td align="center" bgcolor="#C8A36E" style="border-radius: 12px;">
                                        <a href="https://freenow-bakeryicecream.vercel.app" target="_blank" style="display: inline-block; padding: 14px 28px; color: #FFFFFF; font-size: 15px; font-weight: 600; text-decoration: none;">Kunjungi FreeNow Bakery</a>
                                    </td>
                                </tr>
                            </table>
                            <p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0;">Salam manis,<br/><strong style="color: #362321;">Tim FreeNow Bakery & Ice Cream</strong></p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="background-color: #362321; padding: 30px 40px;">
                            <p style="color: #F8F3E8; font-size: 13px; line-height: 1.5; margin: 0;">
                                <strong style="color: #C8A36E;">FreeNow Bakery & Ice Cream</strong><br/>
                                Jl. Sunu Komp. Unhas No. 154, Makassar, Sulawesi Selatan, Indonesia<br/>
                                © 2026 FreeNow Bakery. All rights reserved.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[CONTACT API]", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
