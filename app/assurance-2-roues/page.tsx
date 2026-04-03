import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title:
    "Assurance 2 Roues à Laval — Moto & Scooter | Devis Gratuit Mayenne (53)",
  description:
    "Assurance moto et scooter à Laval. Comparez les formules, obtenez un devis gratuit. Courtiers spécialisés deux-roues en Mayenne.",
  alternates: {
    canonical: `${SITE_URL}/assurance-2-roues`,
  },
};

const formules = [
  {
    titre: "Tiers simple",
    description:
      "L'essentiel légal. Couvre les dommages causés aux tiers, pas votre véhicule.",
  },
  {
    titre: "Tiers étendu",
    description:
      "Ajoute vol, incendie, bris de glace du casque. Bon compromis pour les deux-roues du quotidien.",
  },
  {
    titre: "Tous risques",
    description:
      "Protection complète. Recommandée pour les motos neuves ou de valeur.",
  },
];

export default function Assurance2RouesPage() {
  return (
    <div
      className="max-w-4xl mx-auto px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      <h1
        className="text-3xl sm:text-4xl font-bold text-white mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        L&apos;assurance 2 roues à Laval : vos obligations
      </h1>

      <p className="text-white text-base leading-7 mb-12">
        Comme pour la voiture, assurer votre deux-roues est obligatoire dès lors
        qu&apos;il circule sur la voie publique. Circuler sans assurance expose
        à des sanctions sévères : amende jusqu&apos;à 3 750 €, confiscation du
        véhicule, suspension du permis.
      </p>

      {/* 3 cartes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {formules.map((f) => (
          <div
            key={f.titre}
            className="bg-white rounded-2xl p-6 shadow-sm"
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
        Les garanties et tarifs varient fortement selon la cylindrée, votre
        ancienneté de permis et votre lieu de résidence. Un devis personnalisé
        fait toute la différence.
      </p>

      <div className="text-center">
        <CTAButton />
      </div>
    </div>
  );
}
