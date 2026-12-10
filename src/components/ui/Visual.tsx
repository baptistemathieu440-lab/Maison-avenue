import Image from "next/image";
import { Mockup } from "@/components/mockups/Mockup";
import type { MockupKind } from "@/components/mockups/types";

/**
 * Affiche l'image réelle si elle est fournie, sinon la maquette générée.
 * Les images réelles se placent dans /public/images/ (format WebP ou AVIF conseillé, 1600 px de large).
 */
export function Visual({
  mockup,
  image,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}: {
  mockup: MockupKind;
  image?: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[4/3] overflow-hidden bg-beige ${className}`}>
      {image ? (
        <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <Mockup kind={mockup} alt={alt} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
