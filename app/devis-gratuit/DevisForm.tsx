"use client";

import { useState } from "react";
import Link from "next/link";

const TOTAL_STEPS = 5;

interface FormData {
  typeVehicule: string;
  marqueModele: string;
  usage: string;
  codePostal: string;
  anneesPermis: string;
  formule: string;
  nomPrenom: string;
  email: string;
  telephone: string;
  consentement: boolean;
}

const initialData: FormData = {
  typeVehicule: "",
  marqueModele: "",
  usage: "",
  codePostal: "",
  anneesPermis: "",
  formule: "",
  nomPrenom: "",
  email: "",
  telephone: "",
  consentement: false,
};

export default function DevisForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(initialData);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const progress = ((step - 1) / TOTAL_STEPS) * 100;

  function update(field: keyof FormData, value: string | boolean) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  function next() {
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }

  function prev() {
    setStep((s) => Math.max(s - 1, 1));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!data.consentement) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Erreur serveur");
      setSubmitted(true);
    } catch {
      setError(
        "Une erreur est survenue. Veuillez réessayer ou nous contacter directement."
      );
    } finally {
      setLoading(false);
    }
  }

  // --- Confirmation ---
  if (submitted) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center px-6"
        style={{ fontFamily: "var(--font-lato)" }}
      >
        <div className="bg-white rounded-2xl p-10 max-w-lg w-full text-center shadow-lg">
          <div className="text-5xl mb-6">✅</div>
          <h2
            className="text-2xl font-bold mb-4"
            style={{ fontFamily: "var(--font-playfair)", color: "#8B1A1A" }}
          >
            Demande reçue !
          </h2>
          <p className="text-base leading-7" style={{ color: "#8B1A1A" }}>
            Votre demande de devis a bien été reçue. Vous allez recevoir un
            devis très prochainement. Merci de votre visite !
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-start px-6 py-16"
      style={{ fontFamily: "var(--font-lato)" }}
    >
      {/* Titre page */}
      <h1
        className="text-3xl font-bold text-white mb-8 text-center"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Votre devis gratuit en ligne
      </h1>

      {/* Carte formulaire */}
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-xl overflow-hidden">
        {/* Barre de progression */}
        <div className="px-8 pt-8">
          <div className="flex items-center justify-between mb-2">
            <span
              className="text-sm font-bold"
              style={{ color: "#8B1A1A" }}
            >
              Étape {step} / {TOTAL_STEPS}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${progress + 100 / TOTAL_STEPS}%`,
                backgroundColor: "#8B1A1A",
              }}
            />
          </div>
        </div>

        {/* Contenu étape */}
        <div className="px-8 pb-8">
          {/* Étape 1 */}
          {step === 1 && (
            <div>
              <h2
                className="text-xl font-bold mb-6 text-center"
                style={{ fontFamily: "var(--font-playfair)", color: "#8B1A1A" }}
              >
                Que voulez-vous assurer ?
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Une voiture", icon: "🚗", value: "Voiture" },
                  { label: "Un deux-roues", icon: "🏍️", value: "Deux-roues" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      update("typeVehicule", opt.value);
                      next();
                    }}
                    className="flex flex-col items-center justify-center py-8 rounded-xl border-2 transition-all duration-200 hover:scale-[1.03] cursor-pointer"
                    style={{
                      borderColor:
                        data.typeVehicule === opt.value ? "#8B1A1A" : "#e5e7eb",
                      backgroundColor:
                        data.typeVehicule === opt.value
                          ? "#fff0f0"
                          : "#ffffff",
                      color: "#8B1A1A",
                    }}
                  >
                    <span className="text-4xl mb-3">{opt.icon}</span>
                    <span className="font-bold text-sm">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Étape 2 */}
          {step === 2 && (
            <div>
              <h2
                className="text-xl font-bold mb-6"
                style={{ fontFamily: "var(--font-playfair)", color: "#8B1A1A" }}
              >
                Votre véhicule
              </h2>
              <div className="space-y-4">
                <div>
                  <label
                    className="block text-sm font-bold mb-1"
                    style={{ color: "#8B1A1A" }}
                  >
                    Marque et modèle
                  </label>
                  <input
                    type="text"
                    placeholder="ex : Renault Clio"
                    value={data.marqueModele}
                    onChange={(e) => update("marqueModele", e.target.value)}
                    className="w-full border-2 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#8B1A1A] transition-colors"
                    style={{ borderColor: "#e5e7eb", color: "#333" }}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold mb-1"
                    style={{ color: "#8B1A1A" }}
                  >
                    Usage du véhicule
                  </label>
                  <select
                    value={data.usage}
                    onChange={(e) => update("usage", e.target.value)}
                    className="w-full border-2 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#8B1A1A] transition-colors bg-white"
                    style={{ borderColor: "#e5e7eb", color: "#333" }}
                  >
                    <option value="">Sélectionner…</option>
                    <option value="Usage personnel">Usage personnel</option>
                    <option value="Usage professionnel">
                      Usage professionnel
                    </option>
                    <option value="Usage mixte">Usage mixte</option>
                  </select>
                </div>
              </div>
              <NavButtons
                prev={prev}
                next={next}
                canNext={!!data.marqueModele && !!data.usage}
              />
            </div>
          )}

          {/* Étape 3 */}
          {step === 3 && (
            <div>
              <h2
                className="text-xl font-bold mb-6"
                style={{ fontFamily: "var(--font-playfair)", color: "#8B1A1A" }}
              >
                Votre profil conducteur
              </h2>
              <div className="space-y-4">
                <div>
                  <label
                    className="block text-sm font-bold mb-1"
                    style={{ color: "#8B1A1A" }}
                  >
                    Code postal
                  </label>
                  <input
                    type="text"
                    placeholder="ex : 53000"
                    value={data.codePostal}
                    onChange={(e) => update("codePostal", e.target.value)}
                    maxLength={5}
                    className="w-full border-2 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#8B1A1A] transition-colors"
                    style={{ borderColor: "#e5e7eb", color: "#333" }}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold mb-1"
                    style={{ color: "#8B1A1A" }}
                  >
                    Années de permis
                  </label>
                  <input
                    type="number"
                    placeholder="ex : 5"
                    min={0}
                    max={60}
                    value={data.anneesPermis}
                    onChange={(e) => update("anneesPermis", e.target.value)}
                    className="w-full border-2 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#8B1A1A] transition-colors"
                    style={{ borderColor: "#e5e7eb", color: "#333" }}
                  />
                </div>
              </div>
              <NavButtons
                prev={prev}
                next={next}
                canNext={!!data.codePostal && !!data.anneesPermis}
              />
            </div>
          )}

          {/* Étape 4 */}
          {step === 4 && (
            <div>
              <h2
                className="text-xl font-bold mb-6"
                style={{ fontFamily: "var(--font-playfair)", color: "#8B1A1A" }}
              >
                Quelle formule vous intéresse ?
              </h2>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  "Tiers simple",
                  "Tiers étendu",
                  "Tous risques",
                  "Au kilomètre",
                ].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => update("formule", f)}
                    className="py-4 px-3 rounded-xl border-2 text-sm font-bold transition-all duration-200 hover:scale-[1.02] cursor-pointer"
                    style={{
                      borderColor:
                        data.formule === f ? "#8B1A1A" : "#e5e7eb",
                      backgroundColor:
                        data.formule === f ? "#fff0f0" : "#ffffff",
                      color: "#8B1A1A",
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <NavButtons
                prev={prev}
                next={next}
                canNext={!!data.formule}
              />
            </div>
          )}

          {/* Étape 5 */}
          {step === 5 && (
            <form onSubmit={handleSubmit}>
              <h2
                className="text-xl font-bold mb-6"
                style={{ fontFamily: "var(--font-playfair)", color: "#8B1A1A" }}
              >
                Vos coordonnées
              </h2>
              <div className="space-y-4 mb-6">
                <div>
                  <label
                    className="block text-sm font-bold mb-1"
                    style={{ color: "#8B1A1A" }}
                  >
                    Nom et prénom
                  </label>
                  <input
                    type="text"
                    placeholder="ex : Jean Dupont"
                    required
                    value={data.nomPrenom}
                    onChange={(e) => update("nomPrenom", e.target.value)}
                    className="w-full border-2 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#8B1A1A] transition-colors"
                    style={{ borderColor: "#e5e7eb", color: "#333" }}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold mb-1"
                    style={{ color: "#8B1A1A" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="ex : jean@exemple.fr"
                    required
                    value={data.email}
                    onChange={(e) => update("email", e.target.value)}
                    className="w-full border-2 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#8B1A1A] transition-colors"
                    style={{ borderColor: "#e5e7eb", color: "#333" }}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold mb-1"
                    style={{ color: "#8B1A1A" }}
                  >
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    placeholder="ex : 06 12 34 56 78"
                    required
                    value={data.telephone}
                    onChange={(e) => update("telephone", e.target.value)}
                    className="w-full border-2 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#8B1A1A] transition-colors"
                    style={{ borderColor: "#e5e7eb", color: "#333" }}
                  />
                </div>

                {/* Consentement RGPD */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    required
                    checked={data.consentement}
                    onChange={(e) =>
                      update("consentement", e.target.checked)
                    }
                    className="mt-1 w-4 h-4 accent-[#8B1A1A] cursor-pointer shrink-0"
                  />
                  <span className="text-xs leading-5" style={{ color: "#555" }}>
                    J&apos;accepte que mes informations soient transmises à des
                    courtiers partenaires afin de recevoir des devis
                    d&apos;assurance personnalisés.{" "}
                    <Link
                      href="/mentions-legales#confidentialite"
                      className="underline hover:opacity-80"
                      style={{ color: "#8B1A1A" }}
                    >
                      Voir notre politique de confidentialité.
                    </Link>
                  </span>
                </label>
              </div>

              {error && (
                <p className="text-red-600 text-sm mb-4">{error}</p>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={prev}
                  className="flex-none px-5 py-3 rounded-full border-2 text-sm font-bold transition-colors hover:bg-gray-50 cursor-pointer"
                  style={{ borderColor: "#8B1A1A", color: "#8B1A1A" }}
                >
                  ← Retour
                </button>
                <button
                  type="submit"
                  disabled={!data.consentement || loading}
                  className="flex-1 py-3 rounded-full text-white text-sm font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  style={{ backgroundColor: "#8B1A1A" }}
                >
                  {loading ? "Envoi en cours…" : "Envoyer ma demande"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function NavButtons({
  prev,
  next,
  canNext,
}: {
  prev: () => void;
  next: () => void;
  canNext: boolean;
}) {
  return (
    <div className="flex gap-3 mt-6">
      <button
        type="button"
        onClick={prev}
        className="flex-none px-5 py-3 rounded-full border-2 text-sm font-bold transition-colors hover:bg-gray-50 cursor-pointer"
        style={{ borderColor: "#8B1A1A", color: "#8B1A1A" }}
      >
        ← Retour
      </button>
      <button
        type="button"
        onClick={next}
        disabled={!canNext}
        className="flex-1 py-3 rounded-full text-white text-sm font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        style={{ backgroundColor: "#8B1A1A" }}
      >
        Suivant →
      </button>
    </div>
  );
}
