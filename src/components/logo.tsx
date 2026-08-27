import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/recovery-reform-logo.png.asset.json";

export function Logo({
  className = "",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 ${className}`}
      aria-label="Recovery Reform — home"
    >
      <img
        src={logoAsset.url}
        alt="Recovery Reform"
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 rounded-lg object-cover"
        style={{ background: "var(--navy)" }}
      />
      <span
        className={`font-display text-lg font-bold leading-none tracking-tight ${
          variant === "light" ? "text-white" : "text-navy"
        }`}
      >
        Recovery
        <br />
        Reform
      </span>
    </Link>
  );
}
