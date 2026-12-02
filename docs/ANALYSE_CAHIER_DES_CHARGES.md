# Analyse du Cahier des Charges & Architecture — CARN

**Projet :** Centre d'Alliance de Réveil des Nations (CARN)  
**Phase actuelle :** Première étape — Application Frontend de démonstration (`React · Vite · React Router · CSS`)  
**Phase ultérieure :** Deuxième étape — Backend, Base de données, Authentification et Contrôles d'accès serveur

---

## 1. Synthèse des exigences du cahier des charges

1. **Identité visuelle (Section 3)** :
   - **Bleu marine** (`#0F2744`) : couleur principale (confiance et stabilité).
   - **Bleu clair** (`#E8F1FA`, `#3B82C4`) : couleur secondaire (douceur).
   - **Blanc** (`#FFFFFF`, `#F8FAFC`) : clarté et lisibilité.
   - **Touches dorées** (`#C89D3C`) : mise en valeur discrète sans surcharge.
   - **Sobriété & ergonomie** : design simple, élégant, professionnel, chaleureux, sans décorations religieuses excessives, entièrement responsive (mobile, tablette, ordinateur).

2. **Organisation multi-pages (Sections 4 & 9)** :
   - Navigation principale : `Accueil`, `À propos`, `Programmes`, `Librairie`, `Contact`, `Mon compte`.
   - Page d'accueil en tant que vitrine synthétique (renvoyant vers les pages dédiées sans tout afficher sur l'accueil).
   - Librairie indépendante avec prix en **FCFA**, disponibilité, fiche détaillée (`/librairie/:id`) et demande de commande.

3. **Séparation stricte des espaces privés (Sections 5, 6, 7 & 9)** :
   - **Espace Membre (`/membre/*`)** : accès personnel cloisonné aux données du membre connecté (profil avec champs modifiables autorisés, programmes/annonces, enseignements, librairie et suivi de ses demandes de commande, cotisations/contributions personnelles, présences personnelles, notifications).
   - **Espace Administration (`/admin/*`)** : distinct de l'espace membre, avec comptes individuels par responsable (aucun code universel partagé) et contrôle d'accès par permissions (`members`, `events`, `bookstore`, `finances`, `attendance`, `access`).

4. **Sécurité & Données fictives (Sections 7 & 8)** :
   - Cette version frontend utilise des données fictives centralisées dans `src/data/mockData.js` et `src/config/siteConfig.js`.
   - Comme stipulé à la section 7, les contrôles frontend ne constituent pas une sécurité réelle tant que le backend et les contrôles serveur ne sont pas déployés.

---

## 2. Arborescence créée

```text
alliance/
├── docs/
│   └── ANALYSE_CAHIER_DES_CHARGES.md
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── pastor-portrait.svg
│   ├── components/
│   │   ├── BookCover.jsx
│   │   ├── Footer.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── PrivateLayout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── PublicLayout.jsx
│   │   └── StatusBadge.jsx
│   ├── config/
│   │   └── siteConfig.js
│   ├── context/
│   │   └── AppContext.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── AdminAccessPage.jsx
│   │   │   ├── AdminAttendancePage.jsx
│   │   │   ├── AdminBookstorePage.jsx
│   │   │   ├── AdminContributionsPage.jsx
│   │   │   ├── AdminDashboardPage.jsx
│   │   │   ├── AdminMembersPage.jsx
│   │   │   └── AdminProgramsPage.jsx
│   │   ├── auth/
│   │   │   ├── AccountHubPage.jsx
│   │   │   ├── AdminLoginPage.jsx
│   │   │   └── MemberLoginPage.jsx
│   │   ├── member/
│   │   │   ├── MemberAttendancePage.jsx
│   │   │   ├── MemberBookstorePage.jsx
│   │   │   ├── MemberContributionsPage.jsx
│   │   │   ├── MemberDashboardPage.jsx
│   │   │   ├── MemberProfilePage.jsx
│   │   │   ├── MemberProgramsPage.jsx
│   │   │   └── MemberTeachingsPage.jsx
│   │   └── public/
│   │       ├── AboutPage.jsx
│   │       ├── BookDetailPage.jsx
│   │       ├── BookstorePage.jsx
│   │       ├── ContactPage.jsx
│   │       ├── HomePage.jsx
│   │       └── ProgramsPage.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── theme.css
│   ├── App.jsx
│   └── main.jsx
└── index.html
```

---

## 3. Éléments à confirmer avant la mise en production (Section 12)

Tous ces éléments sont isolés dans `src/config/siteConfig.js` et `src/data/mockData.js` pour un remplacement rapide :

- [ ] **Pasteur / Prophète** : nom exact, photographie officielle et biographie validée.
- [ ] **Coordonnées CARN** : adresse physique exacte, coordonnées GPS pour la carte, numéros de téléphone, courriel officiel et liens vers les réseaux sociaux.
- [ ] **Programmes** : calendrier réel des cultes, veillées, séminaires, conférences et lieux.
- [ ] **Librairie** : catalogue définitif, couvertures réelles, prix en FCFA, disponibilité, et modalités officielles de commande, de paiement et de livraison.
- [ ] **Cotisations et contributions** : règles de suivi, types de contributions et personnes autorisées à consulter les données financières.
- [ ] **Rôles administratifs** : liste exacte des responsables, rôles et permissions associées.

---

## 4. Préparation Phase 2 (Backend ultérieur)

L'état applicatif dans `src/context/AppContext.jsx` modélise déjà les entités métier prêtes à être reliées à une API REST/GraphQL et une base de données relationnelle :
- `members` (dossiers membres, état de compte `active | pending | suspended`)
- `adminAccounts` (comptes individuels, rôle, permissions granulaires, statut)
- `events` (catégorie, date ISO, horaire, lieu, description)
- `announcements` (titre, contenu, date, audience, auteur)
- `teachings` (titre, série, prédicateur, date, format, durée, résumé)
- `books` (titre, auteur, prix FCFA, disponibilité, stock, description, thème couverture)
- `orders` (membre ou visiteur, livre, quantité, statut `En attente | Confirmée | Livrée | Annulée`)
- `contributions` (membre, type, montant FCFA, date, mode, référence)
- `attendance` (événement, membre, statut `Présent | Excusé | Absent`, date)
- `notifications` (destinataire, titre, message, statut lu/non lu)
