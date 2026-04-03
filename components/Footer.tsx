import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="border border-gray-200 mx-[18px] mb-[14px]"
      style={{ backgroundColor: "#f5f5f5", borderRadius: "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span
          className="text-gray-400 text-xs"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          © {new Date().getFullYear()} Devis Assurance Laval
        </span>
        <div className="flex items-center gap-5">
          <Link
            href="/mentions-legales"
            className="text-gray-500 text-xs hover:text-gray-800 transition-colors duration-150"
          >
            Mentions légales
          </Link>
          <Link
            href="/mentions-legales#confidentialite"
            className="text-gray-500 text-xs hover:text-gray-800 transition-colors duration-150"
          >
            Politique de confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
