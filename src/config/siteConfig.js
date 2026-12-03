import pastorPortrait from '../assets/pastor-portrait.svg'

/**
 * Configuration centralisée du CARN.
 * Section 12 du cahier des charges :
 * Tous les éléments ci-dessous sont des valeurs de démonstration à confirmer
 * et valider par les responsables du CARN avant la mise en production.
 */
export const siteConfig = {
  churchName: "Centre d'Alliance de Réveil des Nations",
  churchShortName: 'CARN',
  tagline: 'Foi · Parole · Communion · Réveil des Nations',
  demoBannerText:
    "Version de démonstration (Phase 1 — Frontend). Les données affichées sont fictives et devront être confirmées avant la mise en production.",

  pastor: {
    title: 'Pasteur Principal & Prophète',
    name: 'Prophète Emmanuel K. Mensah (Démo)',
    photo: pastorPortrait,
    photoNote: 'Photographie officielle à confirmer avant mise en production',
    shortWelcome:
      "Bienvenue au Centre d'Alliance de Réveil des Nations. Notre désir est d'offrir à chaque personne un lieu d'écoute, d'édification spirituelle et de fraternité sincère.",
    welcomeMessage:
      "Bien-aimés, visiteurs et membres de la grande famille du CARN, que la paix et la grâce reposent sur vos foyers. Cette plateforme numérique a été conçue pour rapprocher notre communauté, faciliter l'accès aux programmes et aux enseignements, et accompagner chacun dans sa marche spirituelle au quotidien.",
    biography: [
      "Appelé au ministère pastoral et prophétique, le serviteur de Dieu œuvre depuis plusieurs années pour l'enseignement fidèle des Écritures, la restauration des familles et la formation des disciples.",
      "À travers le Centre d'Alliance de Réveil des Nations (CARN), il porte une vision d'église accueillante, structurée et ouverte sur la société, alliant profondeur spirituelle et accompagnement concret des membres.",
      'Ses ouvrages et enseignements, rassemblés dans la librairie du CARN, accompagnent les croyants dans la prière, la méditation et la croissance spirituelle.',
    ],
  },

  about: {
    history: [
      "Fondé avec la conviction de bâtir une assemblée enracinée dans la Parole et tournée vers le service des nations, le Centre d'Alliance de Réveil des Nations (CARN) rassemble des croyants de tous horizons.",
      "Au fil des années, l'église a développé des cultes hebdomadaires, des temps de prière, des séminaires d'édification et un ministère d'édition visant à rendre accessibles les enseignements fondamentaux.",
    ],
    vision:
      'Former une communauté mature, solidement ancrée dans la foi, rayonnante par son témoignage et engagée pour le réveil spirituel des familles et des nations.',
    mission:
      "Annoncer l'Évangile avec clarté, enseigner la Parole, accompagner chaque membre dans sa croissance spirituelle et favoriser une communion fraternelle authentique.",
    values: [
      {
        title: 'Confiance & Intégrité',
        description:
          'Une gestion transparente, responsable et respectueuse des personnes et des engagements.',
      },
      {
        title: 'Accueil & Fraternité',
        description:
          'Un espace chaleureux où chaque visiteur et chaque membre trouve écoute, soutien et considération.',
      },
      {
        title: 'Enseignement & Croissance',
        description:
          'La mise en valeur des enseignements bibliques et des ouvrages pour édifier durablement les foyers.',
      },
      {
        title: 'Service & Excellence',
        description:
          'Une organisation structurée au service de l’église locale et de ses activités communautaires.',
      },
    ],
  },

  contact: {
    address: 'Avenue de la Paix, Quartier Résidentiel (Adresse à confirmer)',
    city: 'Abidjan — Côte d’Ivoire (Lieu à confirmer)',
    phones: ['+225 07 00 00 00 01 (Démo)', '+225 05 00 00 00 02 (Démo)'],
    email: 'contact@carn-alliance.org (Démo)',
    officeHours: 'Mardi au Vendredi : 09h00 – 17h00 | Dimanche : 08h30 – 13h00',
    coordinates: {
      lat: 5.3484,
      lng: -4.0273,
      label: 'Localisation indicative CARN (coordonnées GPS à confirmer)',
    },
    socials: [
      { name: 'Facebook', handle: '@CARNOfficiel', url: '#facebook-demo' },
      { name: 'YouTube', handle: 'CARN TV Officiel', url: '#youtube-demo' },
      { name: 'Instagram', handle: '@carn.alliance', url: '#instagram-demo' },
      { name: 'WhatsApp', handle: 'Canal Information CARN', url: '#whatsapp-demo' },
    ],
  },

  bookstoreTerms: {
    notice:
      'Modalités provisoires : les conditions définitives de commande, de paiement et de livraison seront précisées par les responsables du CARN avant la mise en service.',
    steps: [
      'Sélectionnez un ouvrage et envoyez votre demande de commande en ligne.',
      'Le secrétariat ou le responsable de la librairie vérifie la disponibilité et confirme la demande.',
      'Le règlement (en espèces au stand librairie ou par transfert mobile selon modalités validées) et le retrait ou la livraison sont organisés avec vous.',
    ],
  },

  contributionsNotice:
    'Règles de cotisation et de contribution à confirmer avant mise en production. Seul le membre concerné et les responsables autorisés (permission Finances) peuvent consulter ces informations.',

  adminPermissionsCatalog: [
    { key: 'members', label: 'Gestion des membres' },
    { key: 'events', label: 'Programmes & notifications' },
    { key: 'media', label: 'Médiathèque audio' },
    { key: 'bookstore', label: 'Librairie & commandes' },
    { key: 'finances', label: 'Cotisations & contributions' },
    { key: 'attendance', label: 'Gestion des présences' },
    { key: 'access', label: 'Gestion des accès' },
  ],
}
