import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Assurance Auto Laval (53) — Devis Gratuit en Ligne",
  description:
    "Trouvez la meilleure assurance auto à Laval en Mayenne. Comparez les offres, obtenez un devis gratuit adapté à votre profil. Réponse rapide.",
  keywords: [
    "assurance auto Laval",
    "assurance voiture Laval 53",
    "devis assurance Laval",
  ],
  alternates: {
    canonical: `${SITE_URL}/assurance-auto-laval`,
  },
};

export default function AssuranceAutoLavalPage() {
  return (
    <div
      className="max-w-3xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-10"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Assurance auto à Laval (53) : trouvez la meilleure offre
      </h1>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Pourquoi comparer son assurance auto à Laval ?
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        Laval, préfecture de la Mayenne, est une ville où la voiture reste
        indispensable. Que vous habitiez le centre-ville ou les communes
        voisines (Changé, L&apos;Huisserie, Bonchamp-lès-Laval), vos besoins en
        assurance sont bien réels — et les tarifs peuvent varier du simple au
        double selon votre profil et votre assureur. Notre rôle est de vous
        connecter avec des courtiers locaux qui connaissent le marché lavallois.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Les tarifs moyens constatés à Laval
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        En zone semi-urbaine comme Laval, les tarifs sont généralement plus
        accessibles qu&apos;en grande métropole. À titre indicatif : tiers
        simple entre 300 et 500 €/an, tiers étendu entre 450 et 700 €/an, tous
        risques entre 600 et 1 200 €/an. Seul un devis personnalisé vous donnera
        votre tarif réel.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Comment obtenir votre devis en 2 minutes ?
      </h2>
      <p className="text-white text-base leading-7 mb-12">
        Remplissez notre formulaire : type de véhicule, usage, années de permis,
        code postal et coordonnées. Nos courtiers partenaires en Mayenne vous
        recontactent rapidement. Sans engagement, sans frais.
      </p>

      <div className="text-center">
        <CTAButton />
      </div>
    </div>
  );
}
