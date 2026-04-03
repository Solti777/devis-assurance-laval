import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";

const SITE_URL = "https://www.devisassurancelaval.fr";

export const metadata: Metadata = {
  title: "Devis Assurance Laval — Comparateur gratuit en ligne | Mayenne (53)",
  description:
    "Obtenez votre devis d'assurance auto ou moto à Laval en quelques minutes. Comparateur gratuit, sans engagement. Courtiers locaux de confiance en Mayenne.",
  alternates: {
    canonical: SITE_URL,
  },
};

export default function HomePage() {
  return (
    <div style={{ fontFamily: "var(--font-lato)" }}>
      {/* Section 1 — Accroche */}
      <section style={{ backgroundColor: "#1f2937" }} className="w-full px-6 py-20">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Nous travaillons avec des courtiers de confiance, offrant la garantie
            de vous trouver l&apos;offre la plus adaptée à vous, et au meilleur
            prix.
          </h1>
          <CTAButton />
          <p
            className="mt-6 text-white text-sm leading-relaxed"
            style={{ fontFamily: "var(--font-lato)", opacity: 0.85, maxWidth: "480px" }}
          >
            Devis Laval compare et négocie pour vous les meilleures garanties du marché.
            Souscription ultra-rapide en moins de 2h par téléphone.
          </p>
        </div>
      </section>

      {/* Section 2 — Contenu SEO */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <h2
          className="text-2xl sm:text-3xl font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Pourquoi passer par un comparateur d&apos;assurances en ligne ?
        </h2>
        <p className="text-white text-base leading-7 mb-4">
          Fini les allers-retours interminables entre assureurs. En quelques
          secondes, notre outil analyse plusieurs formules correspondant
          exactement à votre situation et vous les présente côte à côte.
          Comparez les garanties, identifiez ce qui compte vraiment pour vous,
          et faites un choix éclairé — sans stress.
        </p>
        <p className="text-white text-base leading-7 mb-12">
          L&apos;autre avantage, et il est de taille : les économies. D&apos;un
          simple regard, vous visualisez les différences de tarifs et évitez de
          financer des options superflues. Vous souscrivez en toute clarté, avec
          une vision réelle du marché — et souvent, avec plusieurs euros en
          poche à la fin du mois.
        </p>

        <h2
          className="text-2xl sm:text-3xl font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Comment obtenir votre devis en quelques clics ?
        </h2>
        <p className="text-white text-base leading-7">
          Remplissez rapidement votre profil (type de couverture, besoins
          spécifiques…), et laissez notre comparateur faire le travail. En face
          de vous apparaissent des offres ciblées, avec leurs tarifs et détails
          de garanties. Choisissez celle qui vous correspond, sans aucun
          engagement. En moins de cinq minutes, tout est réglé — et les
          économies sont bien réelles.
        </p>
      </section>

      {/* Section 3 — Accroche locale */}
      <section className="max-w-3xl mx-auto px-6 pb-20 text-center">
        <p
          className="text-2xl sm:text-3xl font-bold text-white mb-8"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Un comparateur local, adapté aux réalités du terrain.
        </p>
        <CTAButton />
      </section>

      {/* Section 4 — Nos expertises */}
      <section style={{ backgroundColor: "#1f2937" }} className="w-full py-20 px-6">
        <h2
          className="text-center font-bold text-white mb-14"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            lineHeight: 1.15,
          }}
        >
          Nos expertises assurances
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              title: "Auto & Voitures sans permis",
              icon: (
                <svg viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-10">
                  <rect x="6" y="14" width="52" height="18" rx="5" fill="white" opacity="0.15"/>
                  <path d="M10,14 L16,4 Q18,2 21,2 L43,2 Q46,2 48,4 L54,14Z" fill="white" opacity="0.25"/>
                  <rect x="6" y="14" width="52" height="18" rx="5" stroke="white" strokeWidth="2"/>
                  <path d="M10,14 L16,4 Q18,2 21,2 L43,2 Q46,2 48,4 L54,14" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                  <circle cx="17" cy="33" r="5" fill="white" opacity="0.9"/>
                  <circle cx="17" cy="33" r="2.5" fill="#8B1A1A"/>
                  <circle cx="47" cy="33" r="5" fill="white" opacity="0.9"/>
                  <circle cx="47" cy="33" r="2.5" fill="#8B1A1A"/>
                  <rect x="22" y="7" width="10" height="7" rx="1.5" fill="white" opacity="0.4"/>
                  <rect x="34" y="7" width="10" height="7" rx="1.5" fill="white" opacity="0.4"/>
                </svg>
              ),
            },
            {
              title: "Deux roues, Moto & Scooter",
              icon: (
                <svg viewBox="0 0 64 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-10">
                  <circle cx="12" cy="30" r="9" stroke="white" strokeWidth="2" fill="white" fillOpacity="0.1"/>
                  <circle cx="12" cy="30" r="4" fill="white" opacity="0.8"/>
                  <circle cx="52" cy="30" r="9" stroke="white" strokeWidth="2" fill="white" fillOpacity="0.1"/>
                  <circle cx="52" cy="30" r="4" fill="white" opacity="0.8"/>
                  <path d="M12,30 L24,12 L36,10 L46,18 L52,30" stroke="white" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
                  <path d="M36,10 L40,4 L48,4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M46,18 Q50,16 54,18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M24,12 L28,22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              ),
            },
            {
              title: "Taxis & VTC",
              icon: (
                <svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-10">
                  <rect x="6" y="16" width="52" height="18" rx="5" fill="white" opacity="0.15"/>
                  <path d="M12,16 L18,5 Q20,2 24,2 L40,2 Q44,2 46,5 L52,16Z" fill="white" opacity="0.25"/>
                  <rect x="6" y="16" width="52" height="18" rx="5" stroke="white" strokeWidth="2"/>
                  <path d="M12,16 L18,5 Q20,2 24,2 L40,2 Q44,2 46,5 L52,16" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                  <circle cx="18" cy="35" r="5" fill="white" opacity="0.9"/>
                  <circle cx="18" cy="35" r="2.5" fill="#8B1A1A"/>
                  <circle cx="46" cy="35" r="5" fill="white" opacity="0.9"/>
                  <circle cx="46" cy="35" r="2.5" fill="#8B1A1A"/>
                  {/* Panneau TAXI sur le toit */}
                  <rect x="24" y="-1" width="16" height="6" rx="2" fill="white" opacity="0.7"/>
                  <text x="32" y="5.5" textAnchor="middle" fontSize="4.5" fontWeight="800" fill="#8B1A1A" fontFamily="Arial, sans-serif">TAXI</text>
                  {/* Damiers sur la carrosserie */}
                  <rect x="10" y="22" width="4" height="4" rx="0.5" fill="white" opacity="0.35"/>
                  <rect x="50" y="22" width="4" height="4" rx="0.5" fill="white" opacity="0.35"/>
                </svg>
              ),
            },
          ].map(({ title, icon }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center gap-5 px-8 py-10 rounded-3xl"
              style={{
                backgroundColor: "#8B1A1A",
                boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
              }}
            >
              {icon}
              <h3
                className="text-white font-bold text-lg leading-snug"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {title}
              </h3>
              <Link
                href="/devis-gratuit"
                className="mt-auto inline-block text-sm font-semibold px-6 py-2.5 rounded-full border-2 border-white text-white transition-all duration-200 hover:bg-white hover:text-[#8B1A1A]"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Devis gratuit
              </Link>
            </div>
          ))}
        </div>
      </section>
      {/* Section 5 — Garanties */}
      <section style={{ backgroundColor: "#8B1A1A" }} className="w-full py-14 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">

          {/* 3 cartes */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                label: "Experts dédiés",
                icon: (
                  <svg viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-8">
                    <circle cx="14" cy="10" r="6" fill="white" opacity="0.9"/>
                    <circle cx="26" cy="10" r="6" fill="white" opacity="0.65"/>
                    <path d="M2,30 Q2,20 14,20 Q26,20 26,30" fill="white" opacity="0.9"/>
                    <path d="M26,22 Q34,22 38,30" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.65"/>
                  </svg>
                ),
              },
              {
                label: "Réponse en 24h *",
                icon: (
                  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
                    <circle cx="18" cy="18" r="15" stroke="white" strokeWidth="2.5" fill="white" fillOpacity="0.1"/>
                    <line x1="18" y1="8" x2="18" y2="18" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                    <line x1="18" y1="18" x2="25" y2="23" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="18" cy="18" r="2" fill="white"/>
                    <line x1="18" y1="3" x2="18" y2="6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="18" y1="30" x2="18" y2="33" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="3" y1="18" x2="6" y2="18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="30" y1="18" x2="33" y2="18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                label: "Les meilleurs prix possibles",
                icon: (
                  <svg viewBox="0 0 36 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-10">
                    <path d="M18,2 L33,8 L33,22 Q33,33 18,38 Q3,33 3,22 L3,8 Z" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="2.2" strokeLinejoin="round"/>
                    <path d="M11,20 L16,25 L25,14" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
            ].map(({ label, icon }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-3 px-6 py-7 rounded-2xl text-center"
                style={{ backgroundColor: "rgba(255,255,255,0.10)" }}
              >
                {icon}
                <span
                  className="text-white font-semibold text-sm leading-snug"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Mention légale */}
          <p
            className="text-center text-white leading-relaxed"
            style={{ fontFamily: "var(--font-lato)", fontSize: "0.6rem", opacity: 0.6, maxWidth: "640px" }}
          >
            * SOUS RÉSERVE DE LA RÉCEPTION D&apos;UN DOSSIER DOCUMENTAIRE COMPLET ET CONFORME AUX EXIGENCES TECHNIQUES DE LA COMPAGNIE D&apos;ASSURANCE MANDATÉE.
          </p>

        </div>
      </section>
    </div>
  );
}
