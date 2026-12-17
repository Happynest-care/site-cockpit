/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Permettre les images locales dans /public
    // Ajouter ici les domaines externes si besoin
    remotePatterns: [],
  },
  // Photos, vidéo et logos gardés 7 jours par le navigateur (puis revérifiés en arrière-plan) :
  // les visites suivantes n'ont plus à les retélécharger.
  // Remplacer un fichier sous le même nom peut donc mettre jusqu'à 7 jours à apparaître chez un visiteur déjà venu.
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }];
    return ["/images/:path*", "/video/:path*", "/logos/:path*", "/og-cockpit.jpg"].map((source) => ({ source, headers: cache }));
  },
};

export default nextConfig;
