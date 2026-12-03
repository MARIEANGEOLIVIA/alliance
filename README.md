# CARN — Centre d'Alliance de Réveil des Nations

Application web frontend conçue conformément au cahier des charges du **Centre d'Alliance de Réveil des Nations (CARN)**.

## Stack technique (Phase 1 — Frontend)
- **React 19** + **Vite**
- **React Router** (`react-router-dom`)
- **CSS** structuré (`src/styles/theme.css` & `src/styles/global.css`) et **Tailwind CSS v4** (`src/styles/index.css`) autour de la palette officielle : turquoise `#14B8A6` (dominante), blanc doux `#F8FDFC`, gris élégant `#6B7280`, bleu pétrole `#0B3B50` et rouge vif `#E52420` (petites touches).
- **qrcode** pour le QR code personnel des membres.

## Lancer le projet en local

```bash
npm install
npm run dev
```

Pour générer le build de production ou vérifier la qualité du code :

```bash
npm run build
npm run lint
```

## Organisation du projet
- `docs/ANALYSE_CAHIER_DES_CHARGES.md` : analyse détaillée du cahier des charges, architecture et checklist de mise en production (Section 12).
- `src/config/siteConfig.js` : informations institutionnelles du CARN à confirmer avant mise en production.
- `src/data/mockData.js` : données fictives de démonstration pour les tests frontend.
- `src/pages/public/` : Accueil, À propos, Programmes, Librairie, Fiche livre, Médiathèque, Contact.
- `src/pages/auth/` : Portail Mon compte, Connexion Membre, Connexion Administration (adresse directe `/mon-compte/admin`).
- `src/pages/member/` : Espace Membre personnel (profil, QR code de présence, programmes/notifications, médiathèque, librairie/commandes, cotisations, présences).
- `src/pages/admin/` : Espace Administration (membres, programmes/notifications, médiathèque audio, librairie/commandes, cotisations, présences par QR code, gestion des accès individuels).
