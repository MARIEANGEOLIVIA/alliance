# CARN — Centre d'Alliance de Réveil des Nations

Application web frontend conçue conformément au cahier des charges du **Centre d'Alliance de Réveil des Nations (CARN)**.

## Stack technique (Phase 1 — Frontend)
- **React 19** + **Vite**
- **React Router** (`react-router-dom`)
- **CSS** structuré (`src/styles/theme.css` & `src/styles/global.css`) autour de la palette officielle : bleu marine, bleu clair, blanc et touches dorées.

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
- `src/pages/public/` : Accueil, À propos, Programmes, Librairie, Fiche livre, Contact.
- `src/pages/auth/` : Portail Mon compte, Connexion Membre, Connexion Administration.
- `src/pages/member/` : Espace Membre personnel (profil, programmes/annonces, enseignements, librairie/commandes, cotisations, présences).
- `src/pages/admin/` : Espace Administration (membres, programmes/annonces, librairie/commandes, cotisations, présences, gestion des accès individuels).
