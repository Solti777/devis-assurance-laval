import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Assurance Taxi & VTC à Laval (53) — Devis Professionnel Gratuit",
  description:
    "Assurance professionnelle taxi et VTC à Laval. RC Pro, garanties transport de personnes. Devis gratuit, courtiers spécialisés Mayenne.",
  keywords: [
    "assurance taxi Laval",
    "assurance VTC Laval",
    "transport de personnes Mayenne",
  ],
  alternates: {
    canonical: `${SITE_URL}/assurance-taxi-vtc-laval`,
  },
};

export default function AssuranceTaxiVtcLavalPage() {
  return (
    <div
      className="max-w-3xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-10"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Assurance Taxi &amp; VTC à Laval (53) : devis professionnel gratuit
      </h1>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Des obligations légales spécifiques
      </h2>
      <p className="text-white text-base leading-7 mb-10">
        Taxi ou VTC, votre véhicule professionnel est soumis à des obligations
        bien plus strictes qu&apos;un particulier. La RC Pro est obligatoire,
        couvrant vos passagers en cas d&apos;accident. S&apos;y ajoutent
        protection du matériel embarqué, assistance 24h/24, véhicule de
        remplacement.
      </p>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Les garanties indispensables
      </h2>
      <ul className="text-white text-base leading-8 list-disc list-inside mb-10">
        <li>RC Pro transport de personnes</li>
        <li>Garantie individuelle conducteur</li>
        <li>Assistance et véhicule de remplacement</li>
        <li>Protection juridique professionnelle</li>
      </ul>

      <h2
        className="text-2xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Un devis adapté à votre activité en Mayenne
      </h2>
      <p className="text-white text-base leading-7 mb-12">
        Artisan taxi indépendant ou chauffeur VTC, nos courtiers partenaires
        connaissent les spécificités du transport de personnes en Mayenne.
        Obtenez une couverture professionnelle au meilleur tarif.
      </p>

      <div className="text-center">
        <CTAButton label="Obtenir mon devis professionnel gratuit" />
      </div>
    </div>
  );
}
