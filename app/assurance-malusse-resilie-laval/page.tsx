import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Assurance Malussé & Résilié Laval (53) — Devis Gratuit",
  description:
    "Malussé ou résilié par votre assureur à Laval ? Des solutions existent. Devis gratuit, courtiers spécialisés en Mayenne.",
  keywords: [
    "assurance malussé Laval",
    "assurance résilié Laval",
    "résiliation Mayenne",
  ],
  alternates: {
    canonical: `${SITE_URL}/assurance-malusse-resilie-laval`,
  },
};

export default function AssuranceMalusseResilieLavalPage() {
  return (
    <div
      className="max-w-3xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-10"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Assurance malussé ou résilié à Laval : des solutions existent
      </h1>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Vous avez été résilié par votre assureur ?
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        La résiliation par un assureur (sinistres répétés, non-paiement, fausse
        déclaration) est un véritable obstacle. Pourtant, conduire sans
        assurance reste illégal. Il existe des solutions spécialisées pour les
        profils résiliés — à Laval comme partout en France.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Vous avez un malus important ?
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        Un CRM supérieur à 1,25 signale un profil &quot;à risque&quot;. Certains
        courtiers spécialisés travaillent avec des assureurs acceptant ces
        profils, souvent avec des conditions spécifiques.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Notre réseau peut vous aider
      </h2>
      <p className="text-white text-base leading-7 mb-12">
        Pas de jugement, juste des solutions. Nos partenaires lavallois
        connaissent les assureurs acceptant les profils difficiles. Remplissez
        le formulaire et recevez une proposition adaptée.
      </p>

      <div className="text-center">
        <CTAButton />
      </div>
    </div>
  );
}
