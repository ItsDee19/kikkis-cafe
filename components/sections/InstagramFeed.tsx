import SectionWrapper from "@/components/ui/SectionWrapper";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/site";

// TODO: choose + configure an embed tool (Curator.io / Elfsight / native) to
// show the live @kikkis_cafe_ feed. Static placeholder grid for now.
const POSTS = [
  "Sizzler Night",
  "Cold Coffee",
  "Corner Booth",
  "Fresh Pasta",
  "Books & Coffee",
  "Golden Hour",
];

export default function InstagramFeed() {
  return (
    <SectionWrapper id="instagram" className="bg-void px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-caramel">
              On Instagram
            </p>
            <h2 className="font-display text-3xl italic leading-tight text-cream md:text-5xl">
              From our corner of Raipur.
            </h2>
          </div>
          <Button href={SITE.instagram} external variant="secondary">
            Follow {SITE.instagramHandle}
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {POSTS.map((p) => (
            <a
              key={p}
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl border border-wood"
              aria-label={`${p} — open Instagram`}
            >
              <PlaceholderImage
                label={p}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-110"
              />
            </a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
