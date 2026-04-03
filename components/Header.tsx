import Link from "next/link";

export default function Header() {
  return (
    <header
      className="fixed left-0 right-0 z-40 px-6 py-4"
      style={{ backgroundColor: "#8B1A1A", top: "82px" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-center">
        <Link href="/" className="flex flex-col items-center leading-tight">
          <span
            className="text-white font-bold text-xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Devis Assurance Laval
          </span>
          <span className="text-white text-xs font-normal opacity-90">
            Création de devis sur mesure et gratuit
          </span>
        </Link>
      </div>
    </header>
  );
}
