import Link from "next/link";
import CoffeeCupMotif from "@/components/ui/CoffeeCupMotif";
import VegBadge from "@/components/ui/VegBadge";
import { SITE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-wood bg-void px-6 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <CoffeeCupMotif size={44} className="text-gold" />
          <p className="mt-3 font-display text-2xl italic text-cream">
            {SITE.name}
          </p>
          <p className="mt-2 font-accent text-base italic text-mist">
            {SITE.tagline}
          </p>
        </div>

        <div className="mt-14 grid gap-10 text-center sm:grid-cols-3 sm:text-left">
          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.25em] text-caramel">
              Visit
            </h3>
            <address className="mt-4 space-y-1 font-body text-sm not-italic leading-relaxed text-mist">
              <p>{SITE.address.line1}</p>
              <p>{SITE.address.line2}</p>
              <p>
                {SITE.address.city}, {SITE.address.state} {SITE.address.pin}
              </p>
              <p className="pt-2 text-cream">
                {SITE.hours}{" "}
                <span className="text-mist">· {SITE.hoursNote}</span>
              </p>
              <p>
                <a
                  href={SITE.phoneHref}
                  className="text-cream transition-colors hover:text-amber"
                >
                  {SITE.phone}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.25em] text-caramel">
              Order
            </h3>
            <ul className="mt-4 space-y-2 font-body text-sm text-mist">
              {(["zomato", "swiggy", "magicpin"] as const).map((k) => (
                <li key={k}>
                  <a
                    href={SITE.order[k]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="capitalize transition-colors hover:text-amber"
                  >
                    {k}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/menu" className="transition-colors hover:text-amber">
                  Full menu
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-xs uppercase tracking-[0.25em] text-caramel">
              Follow
            </h3>
            <ul className="mt-4 space-y-2 font-body text-sm text-mist">
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-amber"
                >
                  Instagram {SITE.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={SITE.mapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-amber"
                >
                  Get directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-wood/50 pt-8 text-center">
          <div className="flex items-center gap-2 text-mist">
            <VegBadge size={14} />
            <span className="font-body text-xs">Pure vegetarian. Always.</span>
          </div>
          <p className="font-body text-xs text-mist/70">
            © {year} {SITE.name} · {SITE.parent}
          </p>
        </div>
      </div>
    </footer>
  );
}
