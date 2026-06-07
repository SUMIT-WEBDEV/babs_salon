import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Placeholder from "@/components/ui/Placeholder";
import { InstagramIcon } from "@/components/ui/icons";

/**
 * Manual responsive Instagram grid (not a live API embed).
 * Renders labelled placeholders until `siteConfig.galleryImages` is populated,
 * then renders the real images automatically.
 */
export default function Gallery() {
  const hasImages = siteConfig.galleryImages.length > 0;
  const tiles = hasImages
    ? siteConfig.galleryImages
    : Array.from({ length: siteConfig.galleryPlaceholderCount });

  return (
    <section id="gallery" className="bg-charcoal-deep py-[var(--section-y)]">
      <Container>
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our Work"
            title="Follow Us on"
            scriptWord="Instagram"
          />
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-gold transition-colors hover:text-gold-bright"
          >
            <InstagramIcon className="h-5 w-5" />
            {siteConfig.instagramHandle}
          </a>
        </div>

        <Reveal>
          <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            {tiles.map((tile, i) => {
              const img = hasImages
                ? (tile as (typeof siteConfig.galleryImages)[number])
                : null;
              return (
                <a
                  key={i}
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-square overflow-hidden rounded-xl"
                  aria-label={`View ${img?.alt ?? `post ${i + 1}`} on Instagram`}
                >
                  {img ? (
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <Placeholder
                      label={`IG post ${i + 1}`}
                      aspect="square"
                      rounded="rounded-xl"
                    />
                  )}
                  <span className="absolute inset-0 flex items-center justify-center bg-charcoal/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <InstagramIcon className="h-7 w-7 text-gold" />
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
