import { NextRequest } from "next/server";

interface LeadData {
  typeVehicule: string;
  marqueModele: string;
  usage: string;
  codePostal: string;
  anneesPermis: string;
  formule: string;
  nomPrenom: string;
  email: string;
  telephone: string;
}

function buildEmailHTML(data: LeadData, receivedAt: string): string {
  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Nouvelle fiche lead — Devis Assurance Laval</title>
</head>
<body style="margin:0;padding:20px;background:#f5f5f5;font-family:Arial,sans-serif;">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1);">
    <!-- Header -->
    <div style="background:#8B1A1A;padding:24px;text-align:center;">
      <h1 style="color:#ffffff;margin:0;font-size:20px;letter-spacing:1px;">NOUVELLE FICHE LEAD</h1>
      <p style="color:#ffffff;margin:6px 0 0;font-size:14px;opacity:0.9;">Devis Assurance Laval</p>
    </div>

    <!-- Contact -->
    <div style="padding:24px;border-bottom:2px solid #f0f0f0;">
      <h2 style="color:#8B1A1A;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px;">Coordonnées</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;width:120px;">Nom</td>
          <td style="padding:6px 0;color:#222;font-size:14px;font-weight:bold;">${data.nomPrenom}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;">Email</td>
          <td style="padding:6px 0;color:#222;font-size:14px;">${data.email}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;">Téléphone</td>
          <td style="padding:6px 0;color:#222;font-size:14px;">${data.telephone}</td>
        </tr>
      </table>
    </div>

    <!-- Véhicule -->
    <div style="padding:24px;border-bottom:2px solid #f0f0f0;">
      <h2 style="color:#8B1A1A;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px;">Véhicule</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;width:120px;">Type</td>
          <td style="padding:6px 0;color:#222;font-size:14px;">${data.typeVehicule}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;">Marque / Modèle</td>
          <td style="padding:6px 0;color:#222;font-size:14px;">${data.marqueModele}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;">Usage</td>
          <td style="padding:6px 0;color:#222;font-size:14px;">${data.usage}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;">Code postal</td>
          <td style="padding:6px 0;color:#222;font-size:14px;">${data.codePostal}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;">Permis</td>
          <td style="padding:6px 0;color:#222;font-size:14px;">${data.anneesPermis} ans</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#555;font-size:14px;">Formule</td>
          <td style="padding:6px 0;color:#222;font-size:14px;font-weight:bold;">${data.formule}</td>
        </tr>
      </table>
    </div>

    <!-- Meta -->
    <div style="padding:24px;background:#fafafa;">
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:4px 0;color:#555;font-size:13px;width:160px;">Reçu le</td>
          <td style="padding:4px 0;color:#222;font-size:13px;">${receivedAt}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;color:#555;font-size:13px;">Consentement RGPD</td>
          <td style="padding:4px 0;color:#2d7a2d;font-size:13px;font-weight:bold;">Oui ✓</td>
        </tr>
      </table>
    </div>
  </div>
</body>
</html>
  `.trim();
}

export async function POST(request: NextRequest) {
  let data: LeadData;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const requiredFields: (keyof LeadData)[] = [
    "typeVehicule",
    "marqueModele",
    "usage",
    "codePostal",
    "anneesPermis",
    "formule",
    "nomPrenom",
    "email",
    "telephone",
  ];
  for (const field of requiredFields) {
    if (!data[field]) {
      return Response.json(
        { error: `Champ manquant : ${field}` },
        { status: 400 }
      );
    }
  }

  const receivedAt = new Date().toLocaleString("fr-FR", {
    timeZone: "Europe/Paris",
    dateStyle: "full",
    timeStyle: "short",
  });

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@example.com";
  const FROM_EMAIL =
    process.env.FROM_EMAIL ?? "noreply@devisassurancelaval.fr";

  if (!RESEND_API_KEY) {
    // Fallback : log en console (dev)
    console.log("=== NOUVEAU LEAD ===");
    console.log(data);
    console.log("Reçu le :", receivedAt);
    return Response.json({ success: true });
  }

  const emailSubject = `🔔 Nouveau lead — ${data.nomPrenom} — ${data.codePostal}`;
  const emailHTML = buildEmailHTML(data, receivedAt);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: `Devis Assurance Laval <${FROM_EMAIL}>`,
      to: [ADMIN_EMAIL],
      subject: emailSubject,
      html: emailHTML,
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Resend error:", errorText);
    return Response.json({ error: "Erreur envoi email" }, { status: 500 });
  }

  return Response.json({ success: true });
}
