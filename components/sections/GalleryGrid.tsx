import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { GALLERY } from "@/lib/content";

export default function GalleryGrid({ limit }: { limit?: number }) {
  const items = limit ? GALLERY.slice(0, limit) : GALLERY;
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      {items.map((img, i) => (
        <Reveal
          key={img.src + i}
          delay={(i % 4) * 0.06}
          className={i % 5 === 0 ? "col-span-2 row-span-2" : ""}
        >
          <div className="group relative h-full overflow-hidden rounded-card border border-line bg-cream-2 shadow-soft">
            <Image
              src={img.src}
              alt={img.alt}
              width={i % 5 === 0 ? 800 : 500}
              height={i % 5 === 0 ? 800 : 500}
              className="aspect-square h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
            />
          </div>
        </Reveal>
      ))}
    </div>
  );
}
