import type { Metadata } from "next";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Mentions Légales & Politique de Confidentialité — Devis Assurance Laval",
  description:
    "Mentions légales et politique de confidentialité du site Devis Assurance Laval.",
  alternates: {
    canonical: `${SITE_URL}/mentions-legales`,
  },
};

function Section({
  id,
  titre,
  children,
}: {
  id?: string;
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-12">
      <h2
        className="text-2xl font-bold text-white mb-6"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {titre}
      </h2>
      <div className="bg-white rounded-2xl p-8" style={{ color: "#8B1A1A" }}>
        {children}
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-sm leading-7">
      <strong>{label} :</strong> {value}
    </p>
  );
}

export default function MentionsLegalesPage() {
  return (
    <div
      className="max-w-3xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-12"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Mentions légales
      </h1>

      <Section titre="Mentions légales">
        <Row label="Éditeur du site" value="Devis Assurance Laval" />
        <Row label="Responsable de publication" value="Devis Assurance Laval" />
        <Row label="Adresse" value="Laval, Mayenne 53" />
        <Row label="Email" value="devisassurancelaval@gmail.com" />
        <Row label="Hébergeur" value="Vercel Inc. — 340 Pine Street, Suite 701, San Francisco, CA 94104, USA" />
        <p className="text-sm leading-7 mt-4" style={{ color: "#8B1A1A" }}>
          Ce site est un service de mise en relation entre particuliers et
          courtiers d&apos;assurance partenaires. Il ne constitue pas un contrat
          d&apos;assurance.
        </p>
      </Section>

      <Section id="confidentialite" titre="Politique de confidentialité">
        <div className="space-y-3 text-sm leading-7" style={{ color: "#8B1A1A" }}>
          <p>
            <strong>Données collectées :</strong> nom, prénom, email, téléphone,
            code postal, années de permis, type de véhicule, couverture
            souhaitée.
          </p>
          <p>
            <strong>Finalité :</strong> mise en relation avec des courtiers
            d&apos;assurance partenaires.
          </p>
          <p>
            <strong>Base légale :</strong> consentement explicite (case à cocher
            dans le formulaire).
          </p>
          <p>
            <strong>Durée de conservation :</strong> 3 ans.
          </p>
          <p>
            <strong>Destinataires :</strong> l&apos;éditeur du site et les
            courtiers partenaires sélectionnés.
          </p>
          <p>
            <strong>Vos droits :</strong> accès, rectification, suppression —
            contact : devisassurancelaval@gmail.com
          </p>
        </div>
      </Section>
    </div>
  );
}
