/**
 * Données fictives de démonstration (Phase 1 — Frontend).
 * Elles permettent de tester toutes les interfaces publiques, membre et administration
 * avant la connexion à la base de données (Phase 2).
 */

export const initialEvents = [
  {
    id: 'evt-1',
    title: 'Culte Dominical d’Action de Grâce',
    category: 'Culte',
    date: '2026-12-06',
    time: '08h30 – 11h30',
    location: 'Sanctuaire Principal du CARN',
    description:
      "Temps de louange, d'adoration, d'intercession et d'enseignement biblique ouvert à toute la famille et aux visiteurs.",
  },
  {
    id: 'evt-2',
    title: 'Veillée de Prière et de Renouveau',
    category: 'Veillée de prière',
    date: '2026-12-11',
    time: '21h30 – 03h30',
    location: 'Sanctuaire Principal du CARN',
    description:
      'Nuit consacrée à la prière pour les familles, la consécration personnelle et le réveil des nations.',
  },
  {
    id: 'evt-3',
    title: 'Séminaire : Les Fondements de l’Alliance',
    category: 'Séminaire',
    date: '2026-12-19',
    time: '09h30 – 16h00',
    location: 'Salle Polyvalente — CARN',
    description:
      'Journée de formation pratique et biblique destinée aux membres, ouvriers et nouveaux convertis.',
  },
  {
    id: 'evt-4',
    title: 'Conférence Annuelle de Fin d’Année',
    category: 'Conférence',
    date: '2026-12-27',
    time: '15h00 – 19h00',
    location: 'Grand Auditorium CARN',
    description:
      'Rencontre spéciale de bilan spirituel, de témoignages et de préparation pour la nouvelle année.',
  },
  {
    id: 'evt-5',
    title: 'Culte de Traversée — Programme Spécial',
    category: 'Programme spécial',
    date: '2026-12-31',
    time: '21h00 – 01h00',
    location: 'Sanctuaire Principal du CARN',
    description:
      'Célébration solennelle d’entrée dans la nouvelle année dans la prière et la proclamation de la Parole.',
  },
  {
    id: 'evt-6',
    title: 'Séminaire sur la Vie de Prière',
    category: 'Séminaire',
    date: '2026-11-14',
    time: '09h00 – 14h30',
    location: 'Salle Polyvalente — CARN',
    description:
      'Session d’enseignement passée axée sur la constance dans la prière et l’écoute spirituelle.',
  },
  {
    id: 'evt-7',
    title: 'Culte Spécial d’Automne & Baptêmes',
    category: 'Culte',
    date: '2026-10-25',
    time: '08h30 – 12h30',
    location: 'Sanctuaire Principal du CARN',
    description:
      'Célébration communautaire ayant réuni l’assemblée autour des nouveaux membres baptisés.',
  },
]

export const initialBooks = [
  {
    id: 'book-1',
    title: "Marcher dans l'Alliance",
    author: 'Prophète Emmanuel K. Mensah (Démo)',
    priceFcfa: 6500,
    availability: 'Disponible',
    stock: 28,
    pages: 196,
    year: 2025,
    theme: 'navy',
    shortDescription:
      'Un guide pratique pour comprendre les fondements bibliques de l’alliance et vivre une foi stable au quotidien.',
    fullDescription:
      "À travers douze chapitres structurés, cet ouvrage pose les bases d'une vie chrétienne équilibrée. Il aborde la fidélité, l'engagement communautaire, l'écoute de la Parole et le discernement dans les décisions de la vie courante.",
  },
  {
    id: 'book-2',
    title: 'Les Sentinelles de l’Aurore',
    author: 'Prophète Emmanuel K. Mensah (Démo)',
    priceFcfa: 5000,
    availability: 'Disponible',
    stock: 15,
    pages: 154,
    year: 2024,
    theme: 'royal',
    shortDescription:
      'Méditations et principes sur la vie de prière, l’intercession pour les familles et la persévérance.',
    fullDescription:
      "Conçu pour accompagner les temps de prière personnels et les veillées, ce livre propose des repères bibliques clairs pour bâtir une discipline d'intercession constante et paisible.",
  },
  {
    id: 'book-3',
    title: 'Bâtir sur le Roc : La Famille Chrétienne',
    author: 'Prophète Emmanuel K. Mensah (Démo)',
    priceFcfa: 7500,
    availability: 'Stock limité',
    stock: 4,
    pages: 224,
    year: 2025,
    theme: 'slate',
    shortDescription:
      'Conseils spirituels et pratiques pour consolider l’unité, le dialogue et la paix au sein des foyers.',
    fullDescription:
      "Un ouvrage accessible à tous les couples et parents, mêlant enseignements des Écritures et applications concrètes pour traverser les saisons de la vie familiale avec sagesse.",
  },
  {
    id: 'book-4',
    title: 'Réveil et Service dans les Nations',
    author: 'Prophète Emmanuel K. Mensah (Démo)',
    priceFcfa: 8000,
    availability: 'Épuisé',
    stock: 0,
    pages: 248,
    year: 2023,
    theme: 'deep',
    shortDescription:
      'Réflexions sur l’appel au service, l’intégrité des responsables et le témoignage chrétien dans la cité.',
    fullDescription:
      "Ouvrage de référence pour les serviteurs, ouvriers et responsables d'assemblée souhaitant allier zèle spirituel, humilité et organisation rigoureuse.",
  },
]

export const initialAnnouncements = [
  {
    id: 'ann-1',
    title: 'Préparation de la Veillée du 11 décembre',
    date: '2026-12-01',
    author: 'Secrétariat CARN',
    audience: 'Tous les membres',
    category: 'Programme / événement',
    content:
      'Les équipes d’accueil et de louange sont attendues dès 19h30 pour la mise en place. Les membres souhaitant soumettre des sujets de prière peuvent les déposer à l’accueil.',
  },
  {
    id: 'ann-2',
    title: 'Réédition prochaine de « Réveil et Service dans les Nations »',
    date: '2026-11-28',
    author: 'Librairie CARN',
    audience: 'Membres & Visiteurs',
    category: 'Annonce générale',
    content:
      'L’ouvrage étant momentanément épuisé, une nouvelle impression est en cours. Vous pouvez tout de même enregistrer une demande de réservation.',
  },
  {
    id: 'ann-3',
    title: 'Mise à jour des coordonnées membres',
    date: '2026-11-20',
    author: 'Administration CARN',
    audience: 'Membres inscrits',
    category: 'Annonce générale',
    content:
      'Chaque membre est invité à vérifier son numéro de téléphone et son quartier de résidence depuis son espace personnel afin de faciliter la communication.',
  },
]

/**
 * Catégories des annonces / notifications publiées par les responsables
 * (cahier des charges, section 5).
 */
export const ANNOUNCEMENT_CATEGORIES = [
  'Culte',
  'Programme / événement',
  'Annonce urgente',
  'Changement d’horaire ou de lieu',
  'Nouvel enseignement',
  'Annonce générale',
]

/**
 * Médiathèque audio (cahier des charges, sections 2 et 5).
 * Chaque audio : titre, thème, prédicateur, date, description, fichier audio.
 * Le fichier de démonstration est un simple son d'essai : les vrais fichiers
 * audio autorisés à la diffusion seront fournis par l'église.
 */
export const DEMO_AUDIO_URL = '/audio/demo-enseignement.wav'

export const initialTeachings = [
  {
    id: 'tch-1',
    title: 'La constance dans la foi face aux épreuves',
    theme: 'Foi',
    series: 'Fondements de la Vie Chrétienne',
    speaker: 'Prophète Emmanuel K. Mensah (Démo)',
    date: '2026-11-29',
    format: 'Audio',
    duration: '52 min',
    audioUrl: DEMO_AUDIO_URL,
    summary:
      'Enseignement sur l’ancrage dans les promesses bibliques et la paix intérieure au milieu des transitions.',
    keyPoints: [
      'Identifier les fondements sur lesquels repose notre confiance.',
      'Cultiver la lecture régulière de la Parole au foyer.',
      'Rester uni à la communion fraternelle dans les moments décisifs.',
    ],
  },
  {
    id: 'tch-2',
    title: 'L’esprit de service et l’humilité',
    theme: 'Service',
    series: 'Disciples et Ouvriers',
    speaker: 'Prophète Emmanuel K. Mensah (Démo)',
    date: '2026-11-22',
    format: 'Audio',
    duration: '38 min',
    audioUrl: DEMO_AUDIO_URL,
    summary:
      'Comment servir dans l’église locale avec fidélité, discrétion et sens des responsabilités.',
    keyPoints: [
      'Le service commence par l’écoute et la disponibilité.',
      'La fidélité dans les petites responsabilités prépare les grandes.',
      'Encourager et soutenir ses frères et sœurs.',
    ],
  },
  {
    id: 'tch-3',
    title: 'Bâtir un autel de prière familial',
    theme: 'Famille',
    series: 'Famille & Alliance',
    speaker: 'Pasteur Adjoint Daniel Yao (Démo)',
    date: '2026-11-15',
    format: 'Audio',
    duration: '45 min',
    audioUrl: DEMO_AUDIO_URL,
    summary:
      'Principes simples pour instaurer des temps de prière et de partage biblique réguliers en famille.',
    keyPoints: [
      'Choisir un créneau court mais régulier accessible à tous.',
      'Associer les enfants par des lectures simples et la reconnaissance.',
      'Prier les uns pour les autres dans le respect et l’écoute.',
    ],
  },
  {
    id: 'tch-4',
    title: 'La prière qui transforme',
    theme: 'Prière',
    series: 'Vie de Prière',
    speaker: 'Pasteur Adjoint Daniel Yao (Démo)',
    date: '2026-11-08',
    format: 'Audio',
    duration: '41 min',
    audioUrl: DEMO_AUDIO_URL,
    summary:
      'Comprendre la prière comme un dialogue quotidien et persévérant avec Dieu.',
    keyPoints: [
      'Prier avec foi et persévérance.',
      'Allier prière personnelle et prière communautaire.',
      'Garder un cœur reconnaissant.',
    ],
  },
  {
    id: 'tch-5',
    title: 'Le réveil commence dans le cœur',
    theme: 'Réveil',
    series: 'Réveil des Nations',
    speaker: 'Prophète Emmanuel K. Mensah (Démo)',
    date: '2026-10-25',
    format: 'Audio',
    duration: '58 min',
    audioUrl: DEMO_AUDIO_URL,
    summary:
      'Message du culte spécial : le renouveau spirituel commence par une vie personnelle consacrée.',
    keyPoints: [
      'Le réveil personnel précède le réveil collectif.',
      'La Parole comme fondement du renouveau.',
      'Porter le message au-delà de l’église.',
    ],
  },
]

export const initialMembers = [
  {
    id: 'mem-1',
    memberCode: 'CARN-M-001',
    fullName: 'Grace Kouadio',
    email: 'grace.kouadio@demo-carn.org',
    phone: '+225 07 11 22 33 44',
    address: 'Cocody Angré, Secteur 7',
    department: 'Accueil & Protocole',
    joinedAt: '2023-03-12',
    status: 'Actif',
    notifyEvents: true,
    notifyBookstore: true,
  },
  {
    id: 'mem-2',
    memberCode: 'CARN-M-002',
    fullName: 'Samuel N’Guessan',
    email: 'samuel.nguessan@demo-carn.org',
    phone: '+225 05 44 55 66 77',
    address: 'Marcory Résidentiel',
    department: 'Chorale & Louange',
    joinedAt: '2024-01-18',
    status: 'Actif',
    notifyEvents: true,
    notifyBookstore: false,
  },
  {
    id: 'mem-3',
    memberCode: 'CARN-M-003',
    fullName: 'Marie-Claire Bamba',
    email: 'mc.bamba@demo-carn.org',
    phone: '+225 01 22 33 44 55',
    address: 'Yopougon Niangon',
    department: 'Intercession',
    joinedAt: '2022-09-05',
    status: 'Actif',
    notifyEvents: true,
    notifyBookstore: true,
  },
  {
    id: 'mem-4',
    memberCode: 'CARN-M-004',
    fullName: 'Jean-Luc Traoré',
    email: 'jl.traore@demo-carn.org',
    phone: '+225 07 88 99 00 11',
    address: 'Plateau, Rue des Jardins',
    department: 'Logistique & Technique',
    joinedAt: '2025-05-10',
    status: 'En attente',
    notifyEvents: true,
    notifyBookstore: false,
  },
]

/**
 * Comptes individuels pour les responsables autorisés (Section 6).
 * Aucun code universel partagé : chaque responsable dispose de son identifiant,
 * de son rôle et de ses permissions explicites.
 */
export const initialAdminAccounts = [
  {
    id: 'adm-1',
    fullName: 'Prophète Emmanuel K. Mensah',
    email: 'pasteur@carn-admin.org',
    role: 'Pasteur Principal',
    status: 'Actif',
    permissions: ['members', 'events', 'media', 'bookstore', 'finances', 'attendance', 'access'],
    lastLogin: '2026-12-01 09:15',
  },
  {
    id: 'adm-2',
    fullName: 'Esther Konan',
    email: 'secretariat@carn-admin.org',
    role: 'Secrétaire Générale',
    status: 'Actif',
    permissions: ['members', 'events', 'media', 'attendance'],
    lastLogin: '2026-11-30 17:40',
  },
  {
    id: 'adm-3',
    fullName: 'David Ouattara',
    email: 'tresorerie@carn-admin.org',
    role: 'Responsable Trésorerie',
    status: 'Actif',
    permissions: ['finances'],
    lastLogin: '2026-11-29 14:20',
  },
  {
    id: 'adm-4',
    fullName: 'Ruth Diabaté',
    email: 'librairie@carn-admin.org',
    role: 'Responsable Librairie',
    status: 'Actif',
    permissions: ['bookstore'],
    lastLogin: '2026-11-28 11:05',
  },
]

export const initialContributions = [
  {
    id: 'ctr-1',
    memberId: 'mem-1',
    type: 'Cotisation mensuelle',
    amountFcfa: 15000,
    date: '2026-11-30',
    method: 'Mobile Money (Démo)',
    reference: 'CARN-FIN-2026-101',
    note: 'Cotisation novembre 2026',
  },
  {
    id: 'ctr-2',
    memberId: 'mem-1',
    type: 'Contribution spéciale',
    amountFcfa: 25000,
    date: '2026-11-10',
    method: 'Espèces — Accueil',
    reference: 'CARN-FIN-2026-089',
    note: 'Soutien œuvre sociale',
  },
  {
    id: 'ctr-3',
    memberId: 'mem-1',
    type: 'Cotisation mensuelle',
    amountFcfa: 15000,
    date: '2026-10-31',
    method: 'Mobile Money (Démo)',
    reference: 'CARN-FIN-2026-064',
    note: 'Cotisation octobre 2026',
  },
  {
    id: 'ctr-4',
    memberId: 'mem-2',
    type: 'Cotisation mensuelle',
    amountFcfa: 10000,
    date: '2026-11-28',
    method: 'Virement',
    reference: 'CARN-FIN-2026-098',
    note: 'Cotisation novembre 2026',
  },
  {
    id: 'ctr-5',
    memberId: 'mem-3',
    type: 'Offrande d’action de grâce',
    amountFcfa: 30000,
    date: '2026-11-24',
    method: 'Espèces — Accueil',
    reference: 'CARN-FIN-2026-093',
    note: 'Action de grâce familiale',
  },
]

export const initialAttendance = [
  {
    id: 'att-1',
    memberId: 'mem-1',
    eventId: 'evt-6',
    eventTitle: 'Séminaire sur la Vie de Prière',
    date: '2026-11-14',
    status: 'Présent',
  },
  {
    id: 'att-2',
    memberId: 'mem-1',
    eventId: 'evt-7',
    eventTitle: 'Culte Spécial d’Automne & Baptêmes',
    date: '2026-10-25',
    status: 'Présent',
  },
  {
    id: 'att-3',
    memberId: 'mem-2',
    eventId: 'evt-6',
    eventTitle: 'Séminaire sur la Vie de Prière',
    date: '2026-11-14',
    status: 'Présent',
  },
  {
    id: 'att-4',
    memberId: 'mem-2',
    eventId: 'evt-7',
    eventTitle: 'Culte Spécial d’Automne & Baptêmes',
    date: '2026-10-25',
    status: 'Excusé',
  },
  {
    id: 'att-5',
    memberId: 'mem-3',
    eventId: 'evt-6',
    eventTitle: 'Séminaire sur la Vie de Prière',
    date: '2026-11-14',
    status: 'Présent',
  },
]

export const initialOrders = [
  {
    id: 'ord-1',
    bookId: 'book-1',
    bookTitle: "Marcher dans l'Alliance",
    quantity: 1,
    totalFcfa: 6500,
    customerName: 'Grace Kouadio',
    customerPhone: '+225 07 11 22 33 44',
    customerEmail: 'grace.kouadio@demo-carn.org',
    memberId: 'mem-1',
    deliveryMode: 'Retrait au stand librairie (dimanche)',
    note: 'Récupération après le culte du matin.',
    status: 'Confirmée',
    createdAt: '2026-11-27',
  },
  {
    id: 'ord-2',
    bookId: 'book-3',
    bookTitle: 'Bâtir sur le Roc : La Famille Chrétienne',
    quantity: 2,
    totalFcfa: 15000,
    customerName: 'Pauline Koffi (Visiteur)',
    customerPhone: '+225 07 65 43 21 00',
    customerEmail: 'pauline.koffi@exemple.org',
    memberId: null,
    deliveryMode: 'À convenir avec la librairie',
    note: 'Merci de me contacter pour le retrait.',
    status: 'En attente',
    createdAt: '2026-11-30',
  },
]

export const initialNotifications = [
  {
    id: 'not-1',
    memberId: 'mem-1',
    title: 'Commande librairie confirmée',
    message:
      'Votre demande pour « Marcher dans l’Alliance » a été confirmée. Retrait disponible au stand librairie.',
    date: '2026-11-28',
    read: false,
  },
  {
    id: 'not-2',
    memberId: 'mem-1',
    title: 'Veillée de prière — 11 décembre',
    message:
      'Rappel : la prochaine veillée de prière aura lieu vendredi 11 décembre à partir de 21h30.',
    date: '2026-12-01',
    read: false,
  },
  {
    id: 'not-3',
    memberId: 'mem-2',
    title: 'Répétition chorale & culte dominical',
    message:
      'Merci de consulter le programme du culte d’action de grâce prévu ce dimanche.',
    date: '2026-11-30',
    read: false,
  },
]
