# BTS SERVICES INFORMATIQUES AUX ORGANISATIONS - SESSION 2025
## Épreuve E5 - Conception et développement d'applications (option SLAM)
## ANNEXE 7-1-B : Fiche descriptive de réalisation professionnelle

---

## DESCRIPTION D'UNE RÉALISATION PROFESSIONNELLE

**N° réalisation :** 1

**Nom, prénom :** KERKENI Fares

**N° candidat :** _(à compléter)_

**☐ Épreuve ponctuelle** / **☐ Contrôle en cours de formation**

**Date :** ....../...../.........

---

### Organisation support de la réalisation professionnelle

L'ESIC - École Supérieure d'Informatique et de Commerce (Malakoff)

---

### Intitulé de la réalisation professionnelle

**Développement d'un portfolio web personnel pour le BTS SIO**

---

**Période de réalisation :** Décembre 2025

**Lieu :** L'ESIC / Domicile (Morsang-sur-Orge)

**Modalité :** ☑ Seul(e) / ☐ En équipe

---

### Compétences travaillées

- ☑ Concevoir et développer une solution applicative
- ☑ Assurer la maintenance corrective ou évolutive d'une solution applicative
- ☑ Gérer les données

---

### Conditions de réalisation (ressources fournies, résultats attendus)

**Contexte :**
Dans le cadre de ma formation BTS SIO option SLAM, j'ai développé un portfolio web personnel permettant de présenter mon profil, mes compétences, mes expériences professionnelles et ma veille technologique. Ce projet répond au besoin de disposer d'une vitrine professionnelle moderne et responsive pour ma recherche d'alternance.

**Ressources fournies :**
- Cahier des charges : site one-page, design minimaliste full black, responsive
- Maquette d'inspiration : site concealed.com
- Données personnelles : CV, informations de contact, expériences professionnelles

**Résultats attendus :**
- Application web fonctionnelle et responsive (mobile, tablette, desktop)
- Interface utilisateur moderne et épurée
- Navigation fluide entre les sections
- Affichage des compétences par catégories
- Section veille technologique avec sources documentées
- Formulaire de contact fonctionnel
- Code source commenté et maintenable

---

### Description des ressources documentaires, matérielles et logicielles utilisées

**Environnement de développement :**
- IDE : Visual Studio Code
- Système d'exploitation : macOS
- Gestionnaire de versions : Git / GitHub

**Technologies utilisées :**

| Catégorie | Technologies |
|-----------|--------------|
| Framework | Next.js 14 (React) |
| Langage | JavaScript (JSX) |
| Styles | SCSS Modules |
| Responsive | CSS Flexbox, Media Queries |
| Fonts | Google Fonts (Inter) |

**Documentation consultée :**
- Documentation officielle Next.js (nextjs.org)
- Documentation React (react.dev)
- Documentation SCSS (sass-lang.com)
- MDN Web Docs (developer.mozilla.org)

---

### Modalités d'accès aux productions et à leur documentation

**Accès au code source :**
- Repository GitHub : https://github.com/fareskerkeni/portfolio-bts-sio
- Branche principale : main

**Accès à l'application :**
- URL de production : _(à déployer sur Vercel)_
- Exécution locale : `npm run dev` (http://localhost:3000)

**Documentation :**
- README.md dans le repository GitHub
- Commentaires dans le code source
- Cette fiche descriptive

---

## VERSO - Descriptif de la réalisation professionnelle

### 1. Présentation du projet

Le portfolio BTS SIO est une application web one-page développée avec Next.js et SCSS. Il présente mon profil professionnel de manière moderne et responsive, avec un design minimaliste full black inspiré des tendances actuelles du web design.

### 2. Architecture technique

```
portfolio-bts-sio/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.jsx          # Layout principal
│   ├── page.jsx            # Page d'accueil
│   └── globals.css         # Import des styles
├── components/             # Composants React
│   ├── Header/             # Navigation
│   ├── Hero/               # Section d'accueil
│   ├── About/              # À propos
│   ├── Skills/             # Compétences
│   ├── Projects/           # Expériences & Projets
│   ├── Veille/             # Veille technologique
│   ├── Contact/            # Coordonnées
│   └── Footer/             # Pied de page
├── styles/                 # Styles globaux
│   └── globals.scss        # Variables CSS, reset, typographie
└── public/                 # Assets statiques
```

### 3. Fonctionnalités développées

**Navigation :**
- Header fixe avec navigation par ancres
- Menu burger responsive pour mobile
- Scroll smooth entre les sections

**Sections du portfolio :**
- **Hero** : Présentation avec nom, titre et boutons d'action
- **About** : Profil professionnel et informations clés
- **Skills** : Compétences organisées par catégories (Développement, BDD, Réseaux, Fibre optique)
- **Projects** : Expériences professionnelles en format galerie
- **Veille** : Articles de veille technologique (IA pour le dev, faille React CVE-2025-55182)
- **Contact** : Email, téléphone et liens (GitHub, LinkedIn, CV)
- **Footer** : Copyright

### 4. Choix techniques justifiés

| Choix | Justification |
|-------|---------------|
| Next.js | Framework React moderne avec SSR, optimisé pour le SEO |
| SCSS Modules | Styles scopés par composant, évite les conflits CSS |
| Flexbox | Layout flexible et responsive sans grid (maîtrise personnelle) |
| CSS Variables | Thème centralisé, facilite la maintenance |
| Design Full Black | Tendance actuelle, professionnel et épuré |

### 5. Difficultés rencontrées et solutions

| Problème | Solution |
|----------|----------|
| Responsive du menu | Implémentation d'un menu burger avec état React |
| Organisation des compétences | Création de catégories avec mapping dynamique |
| Veille technologique à jour | Recherche de sources récentes (décembre 2025) |

### 6. Captures d'écran

_(À ajouter : captures des différentes sections du portfolio)_

### 7. Évolutions possibles

- Ajout d'un mode clair/sombre
- Intégration d'un blog
- Animations au scroll (intersection observer)
- Formulaire de contact fonctionnel avec envoi d'email
- Déploiement sur Vercel avec nom de domaine personnalisé

---

**Date de rédaction :** Décembre 2025

**Signature du candidat :**
