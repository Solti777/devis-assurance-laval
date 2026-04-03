"use client";

import Link from "next/link";

export default function TopBar() {
  return (
    <div
      className="fixed z-50 border border-gray-200"
      style={{ backgroundColor: "#f5f5f5", top: "14px", left: "18px", right: "18px", borderRadius: "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Titre imposant */}
        <Link href="/" className="leading-none">
          <span
            className="font-black uppercase tracking-tight"
            style={{
              fontFamily: "var(--font-lato)",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              color: "#111111",
              letterSpacing: "-0.01em",
            }}
          >
            Devis Assurance Laval
          </span>
        </Link>

        {/* Boutons de navigation */}
        <div className="flex items-center gap-3">
          {[
            { label: "Assurance Auto",    href: "/assurance-auto" },
            { label: "Assurance 2 roues", href: "/assurance-2-roues" },
            { label: "Contact",           href: "/contact" },
            { label: "Devis gratuit",     href: "/devis-gratuit" },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-white text-sm px-4 py-2 rounded-md font-medium transition-all duration-200 hover:bg-white hover:text-gray-800"
              style={{
                fontFamily: "var(--font-lato)",
                backgroundColor: "#374151",
                boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
