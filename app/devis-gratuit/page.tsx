import type { Metadata } from "next";
import DevisForm from "./DevisForm";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Devis Assurance Gratuit à Laval — Réponse rapide | Mayenne (53)",
  description:
    "Remplissez votre demande de devis en 2 minutes. Assurance auto ou moto à Laval. Nos courtiers partenaires vous répondent rapidement.",
  alternates: {
    canonical: `${SITE_URL}/devis-gratuit`,
  },
};

export default function DevisGratuitPage() {
  return <DevisForm />;
}
