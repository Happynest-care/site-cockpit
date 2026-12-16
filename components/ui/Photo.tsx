import { DOSSIER_IMAGES, images, imagesDispo, ratioCss, type ImageName } from "@/data/images";

/**
 * Photo du site, servie en WebP 800 / 1600 px par srcset (voir scripts/images.mjs).
 * - `priority` : chargée en priorité (hero), sinon lazy loading.
 * - Largeur et hauteur toujours déclarées : aucun saut de mise en page.
 * - Fichier manquant : emplacement vert très clair portant le nom du fichier.
 */
export default function Photo({
  name,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className = "",
  rounded = "rounded-3xl",
}: {
  name: ImageName;
  sizes?: string;
  priority?: boolean;
  className?: string;
  rounded?: string;
}) {
  const spec = images[name];
  const dispo = imagesDispo[name];
  const ratio = ratioCss(spec.ratio);

  if (!dispo) {
    return (
      <div
        role="img"
        aria-label={spec.alt}
        style={{ aspectRatio: ratio }}
        className={`flex w-full flex-col items-center justify-center gap-1 overflow-hidden border-2 border-dashed border-brand-200 bg-brand-50 p-4 text-center ${rounded} ${className}`}
      >
        <span className="font-mono text-xs font-semibold text-brand-700">{name}</span>
        <span className="text-[11px] text-brand-700/80">Photo à fournir · {spec.ratio}</span>
      </div>
    );
  }

  // React 18 ne connaît pas encore la prop `fetchPriority` : on passe l'attribut HTML tel quel.
  const priorite = priority ? ({ fetchpriority: "high" } as Record<string, string>) : {};

  return (
    // eslint-disable-next-line @next/next/no-img-element -- WebP pré-générés en 800/1600 px (scripts/images.mjs), servis tels quels
    <img
      src={`${DOSSIER_IMAGES}/${name}-1600.webp`}
      srcSet={`${DOSSIER_IMAGES}/${name}-800.webp ${dispo.w800}w, ${DOSSIER_IMAGES}/${name}-1600.webp ${dispo.w1600}w`}
      sizes={sizes}
      width={dispo.w1600}
      height={dispo.h1600}
      alt={spec.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      {...priorite}
      style={{ aspectRatio: ratio }}
      className={`h-auto w-full object-cover ${rounded} ${className}`}
    />
  );
}
