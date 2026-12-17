"use client";

import { useEffect, type RefObject } from "react";
import { DOSSIER_IMAGES, images, imagesDispo, ratioCss, type ImageName } from "@/data/images";

/**
 * Télécharge à l'avance les photos d'une section à onglets dès qu'elle approche de l'écran :
 * au clic sur un onglet, la photo est déjà là. Le navigateur choisit la même taille (800 ou 1600)
 * que celle qu'il affichera, grâce aux mêmes srcset et sizes. Rien n'est fait en mode économie de données.
 */
export function usePrechargerPhotos(ref: RefObject<HTMLElement>, noms: (ImageName | undefined)[], sizes: string) {
  const cle = noms.filter(Boolean).join(",");
  useEffect(() => {
    const el = ref.current;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!el || conn?.saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        for (const nom of cle.split(",")) {
          const dispo = imagesDispo[nom as ImageName];
          if (!dispo) continue;
          const img = new Image();
          img.decoding = "async";
          img.sizes = sizes;
          img.srcset = `${DOSSIER_IMAGES}/${nom}-800.webp ${dispo.w800}w, ${DOSSIER_IMAGES}/${nom}-1600.webp ${dispo.w1600}w`;
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, cle, sizes]);
}

/**
 * Photo du site, servie en WebP 800 / 1600 px par srcset (voir scripts/images.mjs).
 * - `priority` : chargée en priorité (hero), sinon lazy loading.
 * - Largeur et hauteur toujours déclarées : aucun saut de mise en page.
 * - Fichier manquant : emplacement vert très clair, sans texte.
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
        className={`w-full overflow-hidden bg-brand-50 ${rounded} ${className}`}
      >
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
