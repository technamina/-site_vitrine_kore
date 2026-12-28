# KÔRÉ — Site vitrine

> **L'artisanat malien, le style intemporel.**

KÔRÉ est une marque fictive de chaussures artisanales haut de gamme, imaginée à Bamako, au Mali. Ce dépôt contient le projet de son site vitrine : une expérience web élégante, moderne et responsive qui présente la marque, ses collections et son savoir-faire.

## 1. Identité de marque

- **Nom :** KÔRÉ
- **Activité :** conception et fabrication artisanale de chaussures
- **Positionnement :** premium, élégant, authentique et ancré dans l'artisanat malien
- **Fondateur fictif :** Ali Cissé
- **Signature :** « L'artisanat malien, le style intemporel. »
- **Accroche d'accueil :** « L'élégance se façonne à la main. »

### Direction artistique

Le site adopte une esthétique **Luxury Minimalist / Editorial** : photographie produit mise en valeur, composition aérée, typographie raffinée, tons chauds et détails graphiques subtils inspirés de l'artisanat malien.

### Palette de couleurs

| Usage | Couleur | Code |
|---|---|---|
| Fond principal | Crème | `#F5EFE6` |
| Fond sombre / texte fort | Brun profond | `#211A16` |
| Accent cuir | Brun cuir | `#7A3E2B` |
| Accent secondaire | Bronze doré | `#D9B982` |
| Fond clair | Blanc | `#FFFFFF` |

Le rouge peut apparaître sur certains modèles (par exemple les semelles), mais ne doit pas devenir la couleur dominante de l'identité visuelle.

### Typographie

- **Titres :** Playfair Display
- **Textes et interface :** Montserrat

### Logo

Le logo principal est un **symbole seul**, sans nom ni slogan : un K stylisé intégré à une silhouette de chaussure, avec une finition dorée/métallique. Il doit rester lisible en petit format et fonctionner sur fond clair comme sur fond sombre.

## 2. Objectifs du site

- Présenter l'univers et l'identité de KÔRÉ.
- Mettre en valeur les collections et les modèles.
- Raconter l'histoire de la marque et de son fondateur.
- Expliquer les étapes et la qualité du savoir-faire artisanal.
- Faciliter la prise de contact et les demandes d'information.
- Donner une image haut de gamme, crédible et cohérente de la marque.

Le projet commence comme un **site vitrine**. Une boutique en ligne, un paiement ou une gestion de stock ne sont pas requis dans la première version.

## 3. Pages et contenus

### Accueil

- Grande section hero avec photographie forte, accroche et appel à l'action.
- Présentation courte de la marque.
- Sélection de modèles ou collection mise en avant.
- Mise en lumière du savoir-faire.
- Accès rapide aux collections et au contact.

### Collections

- Grille de présentation des chaussures.
- Pour chaque modèle : photographie, nom, courte description et prix indicatif si disponible.
- Bouton ou lien permettant de demander des renseignements.
- Filtres éventuels si le nombre de modèles le justifie.

### Notre histoire

- Présentation de KÔRÉ et de sa vision.
- Histoire du fondateur fictif Ali Cissé.
- Origines, inspiration, valeurs et ambition de la marque.

### Savoir-faire

- Présentation des matériaux.
- Explication des étapes de fabrication.
- Mise en avant des finitions, de la précision et du travail manuel.
- Photographies de l'atelier et des gestes artisanaux lorsque disponibles.

### Contact

- Formulaire de contact avec validation des champs.
- Coordonnées et liens vers les réseaux sociaux.
- Possibilité de contacter la marque via WhatsApp.
- Localisation : Bamako, Mali.

## 4. Navigation et expérience utilisateur

Navigation principale :

1. Accueil
2. Collections
3. Notre histoire
4. Savoir-faire
5. Contact

Exigences UX/UI :

- Design responsive : mobile, tablette et ordinateur.
- Navigation claire et cohérente.
- Hiérarchie visuelle soignée et espaces généreux.
- Animations discrètes et fluides, sans gêner la lecture.
- États de survol et interactions accessibles.
- Boutons d'action explicites.
- Contrastes et tailles de texte lisibles.
- Images optimisées et chargement maîtrisé.

## 5. Technologies envisagées

| Technologie | Rôle |
|---|---|
| Next.js | Framework React et structure de l'application |
| React | Construction de l'interface |
| TypeScript | Typage et fiabilité du code |
| Tailwind CSS | Styles et responsive design |
| Motion (Framer Motion) | Animations et transitions |
| Lucide React | Icônes |
| Swiper.js | Carrousels, si nécessaire |
| Supabase | Backend, base de données ou stockage, uniquement si nécessaire |
| Resend | Envoi des messages du formulaire, si nécessaire |
| Vercel | Déploiement |

Les intégrations backend ne doivent être ajoutées que lorsqu'une fonctionnalité réelle les justifie. La première version peut rester principalement front-end.

## 6. Outils de travail

- Visual Studio Code
- Git et GitHub
- Penpot ou Figma pour les maquettes
- Chrome pour les tests
- Vercel pour le déploiement

## 7. Structure indicative du projet

Structure à adapter au moment de l'initialisation de Next.js (App Router) :

```text
-site_vitrine_kore/
├── public/
│   ├── images/
│   ├── logo/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── collections/
│   │   ├── notre-histoire/
│   │   ├── savoir-faire/
│   │   └── contact/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── lib/
│   └── styles/
├── README.md
├── package.json
└── ...
```

## 8. Fonctionnalités envisagées

### Première version

- Navigation entre les pages.
- Présentation responsive des collections.
- Galerie ou carrousel de photographies si utile.
- Liens de contact et WhatsApp.
- Formulaire de contact avec validation.
- Animations légères.
- Métadonnées SEO de base et aperçu Open Graph.

### Évolutions possibles

- Gestion dynamique des modèles et collections.
- Espace d'administration.
- Demandes de commande ou de personnalisation.
- Boutique en ligne et paiement sécurisé.
- Gestion de stock.

Ces évolutions ne font pas partie du périmètre initial.

## 9. Qualité et bonnes pratiques

- Organiser le code en composants réutilisables.
- Utiliser TypeScript et des noms explicites.
- Éviter les dépendances inutiles.
- Optimiser les images et les performances.
- Respecter les bonnes pratiques d'accessibilité.
- Tester les principales tailles d'écran et les formulaires.
- Garder une cohérence visuelle sur toutes les pages.

## 10. Informations à compléter

Les éléments suivants restent à définir au fil du projet :

- Catalogue réel ou fictif des modèles.
- Noms, descriptions et prix des chaussures.
- Photographies définitives.
- Coordonnées et liens sociaux.
- Texte final de l'histoire de la marque.
- Informations exactes sur les matériaux et le processus de fabrication.

---

**KÔRÉ — L'élégance se façonne à la main.**
