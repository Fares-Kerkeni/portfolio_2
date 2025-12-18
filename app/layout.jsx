// ============================================
// LAYOUT PRINCIPAL - Racine de l'application
// ============================================
// Ce fichier définit la structure HTML de base
// et les métadonnées du site. Il wrap toutes les pages.
// ============================================

// Import des styles globaux
import '@/styles/globals.scss';

// ============================================
// MÉTADONNÉES DU SITE (SEO)
// ============================================
// Ces infos apparaissent dans les moteurs de recherche
// et quand on partage le site sur les réseaux sociaux

export const metadata = {
  // Titre principal du site
  title: 'Fares Kerkeni | Portfolio BTS SIO',

  // Description pour les moteurs de recherche
  description: 'Portfolio de Fares Kerkeni, étudiant en BTS SIO option SLAM. Développeur web passionné par les nouvelles technologies.',

  // Mots-clés (moins important pour le SEO moderne mais utile)
  keywords: [
    'portfolio',
    'BTS SIO',
    'SLAM',
    'développeur',
    'web',
    'étudiant',
    'Fares Kerkeni',
    'React',
    'Next.js',
    'JavaScript',
  ],

  // Auteur du site
  authors: [{ name: 'Fares Kerkeni' }],

  // Créateur du site
  creator: 'Fares Kerkeni',

  // Configuration Open Graph (pour les partages sur réseaux sociaux)
  openGraph: {
    title: 'Fares Kerkeni | Portfolio BTS SIO',
    description: 'Portfolio de Fares Kerkeni, étudiant en BTS SIO option SLAM.',
    url: 'https://ton-site.com',
    siteName: 'Portfolio Fares Kerkeni',
    locale: 'fr_FR',
    type: 'website',
  },

  // Configuration Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Fares Kerkeni | Portfolio BTS SIO',
    description: 'Portfolio de Fares Kerkeni, étudiant en BTS SIO option SLAM.',
  },

  // Icône du site (favicon)
  icons: {
    icon: '/favicon.ico',
  },

  // Robots (indexation par les moteurs de recherche)
  robots: {
    index: true,
    follow: true,
  },
};


// ============================================
// COMPOSANT ROOTLAYOUT
// ============================================
// Ce composant wrap toute l'application

export default function RootLayout({ children }) {
  return (
    // Balise HTML avec la langue française
    <html lang="fr">
      {/* ---- HEAD ---- */}
      {/* Les métadonnées sont automatiquement injectées par Next.js */}
      <head>
        {/* Import des polices Google Fonts */}
        {/* Inter pour le texte */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>

      {/* ---- BODY ---- */}
      {/* Le contenu des pages sera injecté ici via {children} */}
      <body>
        {children}
      </body>
    </html>
  );
}
