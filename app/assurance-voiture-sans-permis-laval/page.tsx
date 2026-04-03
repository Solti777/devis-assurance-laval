import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Assurance Voiture Sans Permis à Laval (53) — Devis Gratuit",
  description:
    "Assurance VSP et voiturette à Laval. Jeunes dès 14 ans, seniors, personnes sans permis. Devis gratuit en Mayenne.",
  keywords: [
    "assurance VSP Laval",
    "assurance voiturette Laval",
    "sans permis Mayenne",
  ],
  alternates: {
    canonical: `${SITE_URL}/assurance-voiture-sans-permis-laval`,
  },
};

export default function AssuranceVoitureSansPermisLavalPage() {
  return (
    <div
      className="max-w-3xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-10"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Assurance voiture sans permis à Laval (53)
      </h1>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Qui peut conduire une VSP ?
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        Les véhicules sans permis sont accessibles dès 14 ans avec le permis AM.
        Très prisés des seniors et des personnes n&apos;ayant plus leur permis,
        leur usage progresse à Laval et dans toute la Mayenne.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Les spécificités de l&apos;assurance VSP
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        Cylindrée limitée à 50 cm³, vitesse plafonnée à 45 km/h : les VSP
        doivent obligatoirement être assurées malgré leur petite taille.
        Formules disponibles : tiers simple, tiers étendu (vol, incendie) et
        tous risques. Les tarifs sont généralement plus accessibles qu&apos;une
        voiture classique.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Obtenez votre devis VSP à Laval
      </h2>
      <p className="text-white text-base leading-7 mb-12">
        Nos courtiers partenaires en Mayenne proposent des offres adaptées aux
        voiturettes et VSP. Remplissez le formulaire en 2 minutes.
      </p>

      <div className="text-center">
        <CTAButton />
      </div>
    </div>
  );
}
