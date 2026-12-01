import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Expand } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { photos } from "./photos";

const galleryPath = "/media/photo-gallery";
const description = "See Chaman Law Firm’s office and legal team in photographs, including group portraits in traditional barristers’ wigs and gowns.";

export const metadata: Metadata = createMetadata({
  title: "Photo Gallery",
  description,
  path: galleryPath
});

export default function PhotoGalleryPage() {
  return (
    <main className="bg-luxuryBlack pb-16 sm:pb-24">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Media", path: "/media" },
        { name: "Photo Gallery", path: galleryPath }
      ])} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl py-10 sm:py-14">
          <Link
            href="/media"
            className="inline-flex items-center gap-2 text-sm font-semibold text-royalGold hover:text-champagne"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Media Centre
          </Link>
          <h1 className="mt-4 font-heading text-4xl font-bold text-ivory sm:text-6xl">Photo Gallery</h1>
          <p className="mt-4 max-w-xl leading-7 text-ivory/75">
            A look inside Chaman Law Firm and at the lawyers who work here.
          </p>
        </header>
        <ul aria-label="Office and team photographs" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {photos.map((photo, index) => (
            <li key={photo.number} id={`photo-${photo.number}`} className="scroll-mt-28">
              <figure className="overflow-hidden rounded-lg border border-royalGold/20 bg-charcoal">
                <a
                  href={photo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Photo ${photo.number} at full size (opens in a new tab)`}
                  className="group relative block aspect-[4/5] bg-luxuryBlack focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-royalGold"
                >
                  <Image
                    src={photo.url}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 400px"
                    loading={index === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-contain"
                  />
                  <span aria-hidden="true" className="absolute bottom-3 right-3 rounded-md bg-luxuryBlack/90 p-2.5 text-ivory group-hover:bg-royalGold group-hover:text-luxuryBlack">
                    <Expand size={16} />
                  </span>
                </a>
                <figcaption className="flex items-baseline gap-3 border-t border-royalGold/15 px-4 py-4">
                  <span className="shrink-0 text-xs font-semibold text-royalGold">Photo {photo.number}</span>
                  <span className="text-sm text-ivory/85">{photo.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
