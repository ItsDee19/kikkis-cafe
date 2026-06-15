import SectionWrapper from "@/components/ui/SectionWrapper";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

// TODO: replace with Kikki's licensed photos (interior, books, sizzler, etc.)
const SHOTS: { label: string; span: string }[] = [
  { label: "The Interior", span: "md:row-span-2" },
  { label: "Books on the Shelf", span: "" },
  { label: "Sizzler Steam", span: "" },
  { label: "Cold Coffee, Close Up", span: "md:row-span-2" },
  { label: "Friends at the Table", span: "" },
  { label: "Evening Golden Light", span: "" },
];

export default function VibeGallery() {
  return (
    <SectionWrapper id="vibe" className="bg-charcoal px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
            The Vibe
          </p>
          <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
            Come for the food. Stay for the feeling.
          </h2>
        </div>

        <div className="grid auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[210px] md:grid-cols-3">
          {SHOTS.map((shot) => (
            <div
              key={shot.label}
              className={`group relative overflow-hidden rounded-xl border border-wood ${shot.span}`}
            >
              <PlaceholderImage
                label={shot.label}
                sizes="(max-width: 768px) 50vw, 33vw"
                className="transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
