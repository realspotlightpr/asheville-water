import type { PhotoAsset, PhotoNeed } from "../data/seoBuildData";

export function HeroPhoto({ photo }: { photo: PhotoAsset }) {
  return (
    <figure className="bg-navy">
      <div className="relative h-[280px] overflow-hidden sm:h-[440px]">
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      {photo.caption && <figcaption className="px-4 py-3 text-center font-body text-sm text-white/80">{photo.caption}</figcaption>}
    </figure>
  );
}

export function ContentPhoto({ photo }: { photo: PhotoAsset }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-mist bg-white">
      <div className="aspect-[3/2] overflow-hidden bg-mist">
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      {photo.caption && <figcaption className="px-4 py-3 font-body text-sm leading-6 text-ink/60">{photo.caption}</figcaption>}
    </figure>
  );
}

export function PhotoPlaceholder({ slot }: { slot: PhotoNeed }) {
  return (
    <figure className="my-8" data-photo-needed="true">
      <div className="flex min-h-52 flex-col items-start justify-center gap-2 rounded-2xl border-2 border-dashed border-specialist/40 bg-mist px-6 py-8">
        <p className="font-body text-xs font-bold uppercase tracking-[0.16em] text-specialist">Photo needed</p>
        <p className="font-heading text-lg font-bold text-navy">{slot.title}</p>
        <p className="max-w-2xl font-body text-sm leading-6 text-ink/70">{slot.note}</p>
      </div>
    </figure>
  );
}
