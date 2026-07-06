import Image from "next/image";
import type { Look } from "@/lib/content";

export default function LookCard({ look }: { look: Look }) {
  return (
    <div className="group relative overflow-hidden bg-mist">
      <div className={`relative ${look.aspect === "square" ? "aspect-square" : "aspect-[4/5]"}`}>
        <Image
          src={look.image}
          alt={`${look.title} — ${look.category}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
        />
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
