import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Assurance Auto à Laval — Devis gratuit en ligne | Mayenne (53)",
  description:
    "Comparez les assurances auto à Laval. Tiers, tiers étendu, tous risques. Devis gratuit, réponse rapide de courtiers locaux en Mayenne.",
  alternates: {
    canonical: `${SITE_URL}/assurance-auto`,
  },
};

const formules = [
  {
    titre: "Tiers simple",
    description:
      "La couverture minimale obligatoire. Couvre les dommages causés aux autres, pas votre propre véhicule.",
  },
  {
    titre: "Tiers étendu",
    description:
      "Ajoute le vol, l'incendie et souvent le bris de glace. Idéal pour un véhicule de valeur moyenne.",
  },
  {
    titre: "Tous risques",
    description:
      "Protection maximale, y compris si vous êtes responsable. Recommandé pour les véhicules récents.",
  },
];

export default function AssuranceAutoPage() {
  return (
    <div
      className="max-w-4xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        L&apos;assurance auto à Laval : ce que dit la loi
      </h1>

      <p className="text-white text-base leading-7 mb-12">
        En France, assurer votre voiture n&apos;est pas une option : c&apos;est
        une obligation légale. Même si votre véhicule ne quitte jamais le
        garage, il doit être couvert a minima par une assurance responsabilité
        civile. Sans ça, vous risquez une amende, une suspension de permis,
        voire une saisie du véhicule.
      </p>

      {/* 3 cartes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {formules.map((f) => (
          <div
            key={f.titre}
            className="bg-white rounded-2xl p-6 shadow-sm"
            style={{ color: "#8B1A1A" }}
          >
            <h3
              className="text-lg font-bold mb-3"
              style={{ fontFamily: "var(--font-playfair)", color: "#8B1A1A" }}
            >
              {f.titre}
            </h3>
            <p className="text-sm leading-6" style={{ color: "#8B1A1A" }}>
              {f.description}
            </p>
          </div>
        ))}
      </div>

      <p className="text-white text-base leading-7 mb-12">
        <strong>L&apos;assurance au kilomètre :</strong> vous roulez peu ?
        Payez en fonction de votre usage réel — une solution économique pour les
        conducteurs occasionnels.
      </p>

      <div className="text-center">
        <CTAButton />
      </div>
    </div>
  );
}
