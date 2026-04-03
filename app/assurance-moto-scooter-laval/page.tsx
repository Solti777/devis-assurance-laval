import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Assurance Moto & Scooter à Laval (53) — Devis Gratuit",
  description:
    "Assurance moto et scooter à Laval. Vol, casque, équipements, assurance hivernale. Devis gratuit, courtiers deux-roues en Mayenne.",
  keywords: [
    "assurance moto Laval",
    "assurance scooter Laval",
    "deux roues Mayenne",
  ],
  alternates: {
    canonical: `${SITE_URL}/assurance-moto-scooter-laval`,
  },
};

export default function AssuranceMotoScooterLavalPage() {
  return (
    <div
      className="max-w-3xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-10"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Assurance moto &amp; scooter à Laval (53)
      </h1>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Les garanties spécifiques aux deux-roues
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        L&apos;assurance moto ne se résume pas à la responsabilité civile.
        Protection contre le vol et l&apos;incendie, bris de glace, protection
        des équipements (casque, blouson, gants), garantie individuelle
        conducteur : autant de garanties à comparer selon votre usage.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        L&apos;assurance hivernale et saisonnière
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        Vous ne roulez qu&apos;une partie de l&apos;année ? L&apos;assurance
        saisonnière permet de suspendre votre contrat l&apos;hiver tout en
        maintenant une couverture vol et incendie. À Laval, c&apos;est une
        option économique très intéressante.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Jeune conducteur moto à Laval
      </h2>
      <p className="text-white text-base leading-7 mb-12">
        Certains assureurs proposent des offres progressives liées à la
        cylindrée. Nos courtiers vous orienteront vers les meilleures options
        disponibles en Mayenne.
      </p>

      <div className="text-center">
        <CTAButton />
      </div>
    </div>
  );
}
