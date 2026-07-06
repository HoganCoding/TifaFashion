import PlaceholderPlate from "@/components/PlaceholderPlate";
import type { Look } from "@/lib/data";

export default function LookCard({ look }: { look: Look }) {
  return (
    <div className="group relative overflow-hidden bg-mist">
      <div className={`relative ${look.aspect === "square" ? "aspect-square" : "aspect-[4/5]"}`}>
        <PlaceholderPlate label={`Look ${look.id}`} title={look.category} />
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105" />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/70 via-ink/0 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ivory/70">
            {look.category}
          </p>
          <p className="font-display text-lg text-ivory">{look.title}</p>
        </div>
      </div>
    </div>
  );
}
