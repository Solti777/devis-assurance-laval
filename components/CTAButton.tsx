import Link from "next/link";

interface CTAButtonProps {
  label?: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}

export default function CTAButton({
  label = "Obtenir mon devis gratuit",
  href = "/devis-gratuit",
  type,
  onClick,
  className = "",
}: CTAButtonProps) {
  const baseStyle =
    "inline-block bg-white text-bordeaux font-bold px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 text-base cursor-pointer";

  if (type === "submit" || type === "button") {
    return (
      <button
        type={type}
        onClick={onClick}
        className={`${baseStyle} ${className}`}
        style={{ color: "#8B1A1A" }}
      >
        {label}
      </button>
    );
  }

  return (
    <Link
      href={href}
      className={`${baseStyle} ${className}`}
      style={{ color: "#8B1A1A" }}
    >
      {label}
    </Link>
  );
}
