import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Assurance Jeune Conducteur Laval (53) — Devis Gratuit",
  description:
    "Vous êtes jeune conducteur à Laval ? Trouvez une assurance adaptée à votre budget. Devis gratuit, courtiers spécialisés en Mayenne.",
  keywords: [
    "assurance jeune conducteur Laval",
    "premier permis Laval",
    "jeune conducteur Mayenne",
  ],
  alternates: {
    canonical: `${SITE_URL}/assurance-jeune-conducteur-laval`,
  },
};

export default function AssuranceJeuneConduecteurLavalPage() {
  return (
    <div
      className="max-w-3xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-10"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Assurance jeune conducteur à Laval : nos solutions
      </h1>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Pourquoi l&apos;assurance coûte-t-elle plus cher pour les jeunes
        conducteurs ?
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        Les moins de 3 ans de permis sont statistiquement plus accidentogènes.
        Les assureurs appliquent une surprime pouvant aller jusqu&apos;à 100 %
        du tarif de base. À Laval, un jeune conducteur peut payer entre 1 000 et
        2 500 €/an pour une couverture tous risques.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Nos conseils pour réduire votre prime
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        Optez pour un véhicule de faible puissance, choisissez une formule tiers
        simple si votre voiture est ancienne, renseignez-vous sur les offres
        avec boîtier télématique. Les écarts entre assureurs peuvent dépasser
        600 €/an pour le même profil.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Déposez votre demande, on s&apos;occupe du reste
      </h2>
      <p className="text-white text-base leading-7 mb-12">
        Nos courtiers partenaires en Mayenne accompagnent les jeunes conducteurs
        lavallois depuis des années. Remplissez le formulaire en 2 minutes.
      </p>

      <div className="text-center">
        <CTAButton />
      </div>
    </div>
  );
}
