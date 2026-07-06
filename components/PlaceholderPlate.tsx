type Props = {
  label?: string;
  title?: string;
  tone?: "dark" | "light";
  className?: string;
};

const darkGradients = [
  "radial-gradient(120% 140% at 15% 0%, #2a2622 0%, transparent 55%)",
  "radial-gradient(100% 120% at 100% 100%, #262220 0%, transparent 60%)",
  "linear-gradient(160deg, #14110f 0%, #1c1917 45%, #211d1a 100%)",
];

const lightGradients = [
  "radial-gradient(120% 140% at 85% 0%, #f1ede6 0%, transparent 55%)",
  "radial-gradient(100% 120% at 0% 100%, #efe9e0 0%, transparent 60%)",
  "linear-gradient(160deg, #faf9f7 0%, #f1ede6 50%, #e7e2dc 100%)",
];

export default function PlaceholderPlate({ label, title, tone = "dark", className = "" }: Props) {
  const isDark = tone === "dark";

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden ${className}`}
      style={{ background: (isDark ? darkGradients : lightGradients).join(", ") }}
    >
      {/* subtle woven texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 10px)",
          color: isDark ? "#faf9f7" : "#1c1917",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-1 border border-current opacity-[0.08]"
        style={{ color: isDark ? "#faf9f7" : "#1c1917" }}
      />

      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        {label && (
          <p
            className={`eyebrow ${isDark ? "text-ivory/40" : "text-stone/60"}`}
          >
            {label}
          </p>
        )}
        {title && (
          <p
            className={`font-display text-xl italic md:text-2xl ${
              isDark ? "text-ivory/70" : "text-ink/60"
            }`}
          >
            {title}
          </p>
        )}
      </div>
    </div>
  );
}
