"use client";

import { useState } from "react";

const BORDEAUX = "#8B1A1A";

export default function ContactPage() {
  const [form, setForm] = useState({ nom: "", email: "", telephone: "", message: "" });
  const [rgpd, setRgpd] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!rgpd) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div style={{ fontFamily: "var(--font-lato)", backgroundColor: "#1f2937", minHeight: "100vh" }}>
      <div className="max-w-2xl mx-auto px-6 py-20">

        {/* Titre */}
        <h1
          className="text-center font-bold text-white mb-6"
          style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 5vw, 3.2rem)", lineHeight: 1.15 }}
        >
          Votre comparateur partout en France
        </h1>

        {/* Sous-titre */}
        <p className="text-center text-white mb-12" style={{ opacity: 0.85, lineHeight: 1.75, fontSize: "1rem" }}>
          Tout est 100&nbsp;% à distance. De l&apos;envoi du devis à l&apos;édition de l&apos;attestation,
          tout est fluide.{" "}
          <span className="font-bold tracking-wide">RÉACTIVITÉ SOUS 2H.</span>
        </p>

        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl px-8 py-10 flex flex-col gap-5"
          style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.25)" }}
        >
          {/* Nom */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="nom" className="text-sm font-semibold text-gray-700">
              Votre nom <span style={{ color: BORDEAUX }}>*</span>
            </label>
            <input
              id="nom"
              name="nom"
              type="text"
              required
              placeholder="Jean Dupont"
              value={form.nom}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 transition"
              style={{ focusRingColor: BORDEAUX } as React.CSSProperties}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-semibold text-gray-700">
              Votre email <span style={{ color: BORDEAUX }}>*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jean.dupont@email.fr"
              value={form.email}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 transition"
            />
          </div>

          {/* Téléphone */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="telephone" className="text-sm font-semibold text-gray-700">
              Votre téléphone{" "}
              <span className="text-gray-400 font-normal">(optionnel)</span>
            </label>
            <input
              id="telephone"
              name="telephone"
              type="tel"
              placeholder="06 12 34 56 78"
              value={form.telephone}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 transition"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm font-semibold text-gray-700">
              Votre message <span style={{ color: BORDEAUX }}>*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Décrivez votre besoin en assurance..."
              value={form.message}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:ring-2 transition resize-none"
            />
          </div>

          {/* RGPD */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={rgpd}
              onChange={(e) => setRgpd(e.target.checked)}
              className="mt-0.5 w-4 h-4 shrink-0 accent-[#8B1A1A]"
            />
            <span className="text-xs text-gray-500 leading-relaxed">
              J&apos;accepte que Devis Assurance Laval traite mes données personnelles pour répondre
              à ma demande, conformément au RGPD.
            </span>
          </label>

          {/* Bouton */}
          <button
            type="submit"
            disabled={!rgpd || status === "loading" || status === "success"}
            className="w-full py-3.5 rounded-xl text-white font-semibold text-sm tracking-wide transition-all duration-200 disabled:opacity-50"
            style={{ backgroundColor: BORDEAUX, boxShadow: "0 4px 14px rgba(139,26,26,0.35)" }}
          >
            {status === "loading"
              ? "Envoi en cours…"
              : status === "success"
              ? "Message envoyé ✓"
              : "Envoyer le message"}
          </button>

          {status === "success" && (
            <p className="text-center text-sm font-medium" style={{ color: BORDEAUX }}>
              Merci ! Nous reviendrons vers vous sous 2h.
            </p>
          )}
          {status === "error" && (
            <p className="text-center text-sm text-red-600">
              Une erreur s&apos;est produite. Veuillez réessayer.
            </p>
          )}
        </form>

      </div>
    </div>
  );
}
