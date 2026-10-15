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
    const toEmail = process.env.CONTACT_EMAIL_TO || emailUser || "hello@coffeehouselab.com";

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

    const dateStr = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });

    // 1. Email ke Admin
    await transporter.sendMail({
      from: `"Coffeehouse Lab Concierge" <${emailUser}>`,
      to: toEmail,
      subject: `📩 Pesan Baru Concierge: ${name}`,
      replyTo: email,
      html: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notifikasi Pesan Baru - Coffeehouse Lab</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F7F7F7;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F7F7F7; padding: 40px 0; margin: 0; width: 100%;">
        <tr>
            <td align="center" style="padding: 0 10px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(30, 57, 50, 0.08); font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0 auto; max-width: 600px;">
                    <tr>
                        <td align="center" style="background-color: #1E3932; padding: 30px 40px;">
                            <h2 style="color: #FFFFFF; margin: 0; font-size: 20px; font-weight: 700; letter-spacing: 1px;">COFFEEHOUSE LAB</h2>
                            <p style="color: #D2A049; margin: 4px 0 0 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Concierge Inquiries</p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 30px 40px 40px 40px;">
                            <h1 style="color: #1E3932; font-size: 22px; font-weight: 700; margin: 0 0 20px 0;">Notifikasi Pesan Concierge Baru</h1>
                            <p style="color: #3D3935; font-size: 14px; line-height: 1.6; margin: 0 0 15px 0;">Halo <strong style="color: #1E3932;">Tim Concierge Coffeehouse Lab</strong>,</p>
                            <p style="color: #666666; font-size: 14px; line-height: 1.6; margin: 0 0 25px 0;">Ada pesan baru yang masuk melalui formulir kontak website resmi Coffeehouse Lab:</p>
                            
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F7F7F7; border-radius: 12px; margin-bottom: 25px; border: 1px solid #EDEEEE;">
                                <tr>
                                    <td style="padding: 18px 20px;">
                                        <p style="color: #1E3932; font-size: 14px; margin: 0 0 10px 0;"><strong>Nama Pengirim:</strong> <span style="color: #3D3935;">${name}</span></p>
                                        <p style="color: #1E3932; font-size: 14px; margin: 0 0 10px 0;"><strong>Email:</strong> <span style="color: #007042;">${email}</span></p>
                                        <p style="color: #1E3932; font-size: 14px; margin: 0;"><strong>Waktu Dikirim:</strong> <span style="color: #666666;">${dateStr} WIB</span></p>
                                    </td>
                                </tr>
                            </table>

                            <h2 style="color: #1E3932; font-size: 14px; font-weight: 700; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 1px;">Isi Pesan</h2>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 25px;">
                                <tr>
                                    <td style="border-left: 4px solid #007042; padding-left: 16px; background-color: #F7F7F7; border-radius: 0 8px 8px 0; padding: 14px 16px;">
                                        <p style="color: #3D3935; font-size: 14px; line-height: 1.6; margin: 0;">${message.replace(/\n/g, "<br>")}</p>
                                    </td>
                                </tr>
                            </table>
                            <p style="color: #666666; font-size: 13px; line-height: 1.6; margin: 0 0 20px 0;">Balas langsung ke email <strong style="color: #1E3932;">${email}</strong> untuk menanggapi pengirim.</p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="background-color: #1E3932; padding: 24px 30px; border-bottom: 8px solid #382F2D;">
                            <p style="color: rgba(255,255,255,0.7); font-size: 12px; line-height: 1.5; margin: 0;">
                                <strong style="color: #FFFFFF;">Coffeehouse Lab Roastery & Sanctuary</strong><br/>
                                Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat, DKI Jakarta 10330<br/>
                                © 2026 Coffeehouse Lab. All rights reserved.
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
      from: `"Coffeehouse Lab Concierge" <${emailUser}>`,
      to: email,
      subject: `Terima kasih telah menghubungi Coffeehouse Lab ☕`,
      html: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Terima Kasih Telah Menghubungi Coffeehouse Lab</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F7F7F7;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F7F7F7; padding: 40px 0; margin: 0; width: 100%;">
        <tr>
            <td align="center" style="padding: 0 10px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(30, 57, 50, 0.08); font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0 auto; max-width: 600px;">
                    <tr>
                        <td align="center" style="background-color: #1E3932; padding: 30px 40px;">
                            <h2 style="color: #FFFFFF; margin: 0; font-size: 20px; font-weight: 700; letter-spacing: 1px;">COFFEEHOUSE LAB</h2>
                            <p style="color: #D2A049; margin: 4px 0 0 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Specialty Roastery & Sanctuary</p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 30px 40px 40px 40px;">
                            <h1 style="color: #1E3932; font-size: 22px; font-weight: 700; margin: 0 0 18px 0;">Pesan Anda Telah Kami Terima</h1>
                            <p style="color: #3D3935; font-size: 14px; line-height: 1.6; margin: 0 0 15px 0;">Halo <strong style="color: #1E3932;">${name}</strong>,</p>
                            <p style="color: #666666; font-size: 14px; line-height: 1.6; margin: 0 0 20px 0;">Terima kasih telah menyapa Coffeehouse Lab! Pesan Anda sudah terhubung ke tim barista concierge kami.</p>
                            
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F7F7F7; border-radius: 12px; margin-bottom: 25px; border: 1px solid #EDEEEE;">
                                <tr>
                                    <td style="padding: 18px 20px;">
                                        <p style="color: #3D3935; font-size: 13px; line-height: 1.6; margin: 0;">Tim kami akan mempelajari pesan Anda dan membalas dalam waktu <strong>1x24 jam</strong>. Jika ada kebutuhan mendesak atau reservasi meja langsung hari ini, Anda dapat menghubungi barista kami via WhatsApp.</p>
                                    </td>
                                </tr>
                            </table>

                            <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto 30px auto;">
                                <tr>
                                    <td align="center" bgcolor="#007042" style="border-radius: 9999px;">
                                        <a href="https://www.coffeehouselab.com/book" target="_blank" style="display: inline-block; padding: 12px 28px; color: #FFFFFF; font-size: 14px; font-weight: 600; text-decoration: none; border-radius: 9999px;">Jelajahi Menu Book Digital</a>
                                    </td>
                                </tr>
                            </table>
                            <p style="color: #666666; font-size: 14px; line-height: 1.6; margin: 0;">Salam hangat dari slow bar,<br/><strong style="color: #1E3932;">Tim Coffeehouse Lab</strong></p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="background-color: #1E3932; padding: 24px 30px; border-bottom: 8px solid #382F2D;">
                            <p style="color: rgba(255,255,255,0.7); font-size: 12px; line-height: 1.5; margin: 0;">
                                <strong style="color: #FFFFFF;">Coffeehouse Lab Roastery & Sanctuary</strong><br/>
                                Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat, DKI Jakarta 10330<br/>
                                © 2026 Coffeehouse Lab. All rights reserved.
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
