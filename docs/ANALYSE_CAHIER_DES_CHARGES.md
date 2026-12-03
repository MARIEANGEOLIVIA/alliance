# Analyse du Cahier des Charges & Architecture — CARN

**Projet :** Centre d'Alliance de Réveil des Nations (CARN)  
**Référence :** Cahier des charges — version synthétique actualisée (palette turquoise / bleu pétrole / rouge vif)  
**Phase actuelle :** Première étape — Application Frontend de démonstration (`React · Vite · React Router · CSS · Tailwind CSS`)  
**Phase ultérieure :** Deuxième étape — Backend, Base de données, Authentification réelle et services nécessaires

---

## 1. Synthèse des exigences du cahier des charges

1. **Identité visuelle (Section 7)** — palette officielle :

   | Couleur | HEX | Utilisation dans l'application |
   | --- | --- | --- |
   | Turquoise | `#14B8A6` | Couleur principale et dominante : boutons, liens, éléments actifs, bordures. Les nuances `#0D9488` / `#0F766E` sont utilisées pour les boutons et textes afin de rester lisibles. |
   | Blanc doux | `#F8FDFC` | Fond des pages, cartes et espaces clairs. |
   | Gris élégant | `#6B7280` | Textes secondaires et informations discrètes. |
   | Bleu pétrole | `#0B3B50` | Titres, textes forts, navigation, footer et barres latérales. |
   | Rouge vif | `#E52420` | Petites touches uniquement : bouton important, pastilles « urgent », petits accents d'icône. |

   - Style chaleureux, sobre et professionnel, **sans symboles catholiques ni décorations religieuses excessives** : l'emblème en croix a été remplacé par une flamme stylisée (le « réveil »).
   - Animations discrètes : boutons qui réagissent au survol et au clic, transitions douces entre les pages, apparition progressive des sections, animation de chargement, retours visuels après une action. Elles sont désactivées si l'appareil demande de réduire les animations.
   - Footer compact : coordonnées, liens rapides et réseaux sociaux uniquement.
   - Interface responsive (téléphone, tablette, ordinateur).

2. **Pages du site (Section 2)** — chaque rubrique ouvre une page distincte :
   - `Accueil` : bienvenue, présentation courte, pasteur, prochains programmes, quelques livres, derniers enseignements.
   - `À propos` : histoire, vision, mission, valeurs, pasteur.
   - `Programmes` : événements à venir et passés (titre, date, heure, lieu, description).
   - `Librairie` : couverture, titre, auteur, description, prix en **FCFA**, disponibilité, demande de commande (`/librairie/:id`).
   - `Médiathèque` (`/mediatheque`) : enseignements audio classés par thème, prédicateur ou date, avec lecteur (lecture, pause, reprise).
   - `Contact` : coordonnées, réseaux sociaux, formulaire, carte.

3. **Espace membre (`/membre/*`, Section 3)** : profil (champs autorisés), programmes et notifications, médiathèque, **QR code personnel** (`/membre/qr-code`), historique des présences, des commandes et des cotisations.

4. **QR code et présences (Section 4)** : le QR code d'un membre contient `CARN-MEMBRE:<code membre>`. Dans `/admin/presences`, le responsable choisit l'activité puis scanne le QR code (caméra via l'API `BarcodeDetector` de Chrome / Edge, ou lecteur externe qui saisit le code). Une recherche manuelle par nom ou code est prévue. Les doubles enregistrements (même membre, même activité) sont refusés.

5. **Notifications et médiathèque (Section 5)** : les responsables publient des notifications typées (culte, programme, annonce urgente, changement d'horaire ou de lieu, nouvel enseignement, annonce générale). L'ajout d'un audio publie automatiquement une notification « Nouvel enseignement ». Les responsables avec la permission `media` ajoutent, modifient, classent ou retirent les audios (`/admin/mediatheque`).

6. **Espace d'administration (`/admin/*`, Section 6)** : comptes individuels, aucun code universel partagé, permissions `members`, `events`, `media`, `bookstore`, `finances`, `attendance`, `access`. La connexion se fait par l'adresse directe `/mon-compte/admin` (non affichée sur le site public).

7. **Sécurité (Section 8)** : cette version frontend utilise des données fictives (`src/data/mockData.js`, `src/config/siteConfig.js`). Les contrôles frontend **ne constituent pas une sécurité réelle** et ne doivent pas être présentés comme tels : authentification, permissions, sauvegarde des présences, comptes, commandes et notifications à distance nécessitent le backend.

---

## 2. Arborescence principale

```text
alliance/
├── docs/ANALYSE_CAHIER_DES_CHARGES.md
├── public/
│   ├── favicon.svg
│   └── audio/demo-enseignement.wav     # son d'essai (à remplacer par les vrais audios)
├── src/
│   ├── components/
│   │   ├── media/AudioPlayer.jsx       # lecteur audio
│   │   ├── media/MediaLibrary.jsx      # liste + filtres de la médiathèque
│   │   ├── ui/                         # Button, Reveal, SectionHeading (Tailwind)
│   │   ├── CategoryBadge.jsx, QrScanner.jsx, Navbar.jsx, Footer.jsx, ...
│   ├── config/siteConfig.js
│   ├── context/AppContext.jsx
│   ├── data/mockData.js
│   ├── pages/
│   │   ├── public/   (Accueil, À propos, Programmes, Librairie, Médiathèque, Contact)
│   │   ├── auth/     (Mon compte, connexion membre, connexion admin)
│   │   ├── member/   (tableau de bord, profil, QR code, programmes, médiathèque, librairie, cotisations, présences)
│   │   └── admin/    (tableau de bord, membres, programmes & notifications, médiathèque, librairie, cotisations, présences, accès)
│   ├── styles/       (theme.css, global.css, index.css)
│   ├── App.jsx
│   └── main.jsx
└── index.html
```

---

## 3. Informations à fournir et à confirmer avant la mise en production (Section 9)

Tous ces éléments sont isolés dans `src/config/siteConfig.js` et `src/data/mockData.js` pour un remplacement rapide :

- [ ] **Coordonnées officielles** : adresse exacte, coordonnées GPS, téléphones, courriel, réseaux sociaux.
- [ ] **Pasteur ou prédicateur** : nom, photo officielle, biographie.
- [ ] **Programmes** : calendrier réel des activités.
- [ ] **Librairie** : catalogue, couvertures, prix en FCFA, modalités de commande.
- [ ] **Médiathèque** : fichiers audio autorisés à la diffusion ; possibilité ou non de téléchargement hors connexion.
- [ ] **Responsables** : liste des responsables et de leurs permissions.
- [ ] **Règles de gestion** : présences, cotisations et contributions.
- [ ] **Notifications** : mode d'envoi (dans l'espace membre uniquement, push, e-mail).

---

## 4. Préparation Phase 2 (Backend)

L'état applicatif (`src/context/AppContext.jsx`) modélise les entités métier à relier à une API et une base de données :
- `members` (dossier membre, code membre utilisé dans le QR code, statut)
- `adminAccounts` (comptes individuels, rôle, permissions, statut)
- `events` (catégorie, date, horaire, lieu, description)
- `announcements` (titre, catégorie, contenu, date, audience, auteur)
- `teachings` — médiathèque (titre, thème, prédicateur, date, durée, description, fichier audio)
- `books`, `orders`, `contributions`
- `attendance` (événement, membre, statut, date — un seul enregistrement par membre et par activité)
- `notifications` (destinataire, titre, message, lu / non lu)
