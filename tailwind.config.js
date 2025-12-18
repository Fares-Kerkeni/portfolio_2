/** @type {import('tailwindcss').Config} */

// Configuration Tailwind CSS
// Note: Tailwind est installé mais on utilise principalement SCSS
// Cette config est là au cas où tu voudrais utiliser Tailwind plus tard

module.exports = {
  // Fichiers à scanner pour les classes Tailwind
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],

  // Thème personnalisé
  theme: {
    extend: {
      // Couleurs du portfolio (thème sombre)
      colors: {
        // Couleur de fond principale (noir profond)
        background: '#040b11',
        // Couleur de fond secondaire
        surface: '#0a1628',
        // Couleur d'accent (bleu électrique)
        accent: '#09f',
        // Texte principal (blanc cassé)
        text: '#e0e0e0',
        // Texte secondaire (gris)
        'text-muted': '#8892a0',
      },

      // Polices personnalisées
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
    },
  },

  // Plugins Tailwind (aucun pour l'instant)
  plugins: [],
};
