/** @type {import('next').NextConfig} */

// Configuration Next.js pour le portfolio BTS SIO
// On utilise le App Router de Next.js 14

const nextConfig = {
  // Activer le mode strict de React pour détecter les problèmes potentiels
  reactStrictMode: true,

  // Configuration des images (permet les images externes si besoin)
  images: {
    // Domaines autorisés pour les images externes
    domains: [],
    // Formats d'images optimisés
    formats: ['image/webp', 'image/avif'],
  },

  // Désactiver les indicateurs de build en dev (moins de pollution visuelle)
  devIndicators: {
    buildActivity: false,
  },
};

module.exports = nextConfig;
