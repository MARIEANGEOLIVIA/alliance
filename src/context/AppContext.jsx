import { useEffect, useMemo, useState } from 'react'
import { AppContext } from './AppContextObject'
import {
  initialAdminAccounts,
  initialAnnouncements,
  initialAttendance,
  initialBooks,
  initialContributions,
  initialEvents,
  initialMembers,
  initialNotifications,
  initialOrders,
  initialTeachings,
} from '../data/mockData'

// Incrémenter la version à chaque modification de la structure des données
// de démonstration : les anciens états enregistrés seront alors ignorés.
const STORAGE_KEY = 'carn_demo_state_v3'
const LEGACY_STORAGE_KEYS = ['carn_demo_state_v1', 'carn_demo_state_v2']

function buildDefaultState() {
  return {
    events: initialEvents,
    books: initialBooks,
    announcements: initialAnnouncements,
    teachings: initialTeachings,
    members: initialMembers,
    adminAccounts: initialAdminAccounts,
    contributions: initialContributions,
    attendance: initialAttendance,
    orders: initialOrders,
    notifications: initialNotifications,
    contactMessages: [],
    currentMemberId: null,
    currentAdminId: null,
  }
}

// Vérifie que l'état sauvegardé a la même structure que l'état par défaut
function isValidSavedState(saved, defaults) {
  if (!saved || typeof saved !== 'object') return false
  return Object.keys(defaults).every((key) => {
    if (!(key in saved)) return false
    if (Array.isArray(defaults[key])) return Array.isArray(saved[key])
    return true
  })
}

// La session (membre / admin connecté) est gardée dans sessionStorage :
// elle se ferme avec l'onglet et n'est pas mélangée aux données de démo.
// ATTENTION : ce n'est pas une vraie sécurité. Les contrôles d'accès réels
// devront être faits côté serveur (Phase 2).
const SESSION_KEY = 'carn_demo_session_v1'

function readSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null')
    return {
      currentMemberId: saved?.currentMemberId ?? null,
      currentAdminId: saved?.currentAdminId ?? null,
    }
  } catch {
    return { currentMemberId: null, currentAdminId: null }
  }
}

function getInitialState() {
  const defaults = buildDefaultState()
  const session = readSession()
  try {
    LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key))
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (isValidSavedState(parsed, defaults)) {
        return { ...parsed, ...session }
      }
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Ignorer les erreurs de stockage local
  }
  return { ...defaults, ...session }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(getInitialState)

  useEffect(() => {
    const { currentMemberId, currentAdminId, ...data } = state
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...data, currentMemberId: null, currentAdminId: null }),
      )
      sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ currentMemberId, currentAdminId }),
      )
    } catch {
      // Ignorer si localStorage indisponible
    }
  }, [state])

  // Un membre suspendu ou un accès désactivé perd sa session immédiatement
  const currentMember = useMemo(
    () =>
      state.members.find(
        (m) => m.id === state.currentMemberId && m.status !== 'Suspendu',
      ) || null,
    [state.members, state.currentMemberId],
  )

  const currentAdmin = useMemo(
    () =>
      state.adminAccounts.find(
        (a) => a.id === state.currentAdminId && a.status === 'Actif',
      ) || null,
    [state.adminAccounts, state.currentAdminId],
  )

  // --- Authentification séparée (Espace Membre vs Espace Administration) ---
  function loginMember(emailOrCode) {
    const query = emailOrCode.trim().toLowerCase()
    const member = state.members.find(
      (m) =>
        m.email.toLowerCase() === query || m.memberCode.toLowerCase() === query,
    )
    if (!member) {
      return { ok: false, error: 'Aucun compte membre trouvé avec cet identifiant.' }
    }
    if (member.status === 'Suspendu') {
      return {
        ok: false,
        error: 'Ce compte membre est actuellement suspendu. Contactez le secrétariat.',
      }
    }
    setState((prev) => ({
      ...prev,
      currentMemberId: member.id,
      currentAdminId: null,
    }))
    return { ok: true, member }
  }

  function logoutMember() {
    setState((prev) => ({ ...prev, currentMemberId: null }))
  }

  function loginAdmin(email) {
    const query = email.trim().toLowerCase()
    const admin = state.adminAccounts.find(
      (a) => a.email.toLowerCase() === query,
    )
    if (!admin) {
      return {
        ok: false,
        error: 'Aucun accès responsable individuel trouvé pour cet email.',
      }
    }
    if (admin.status !== 'Actif') {
      return {
        ok: false,
        error: 'Cet accès responsable est désactivé.',
      }
    }
    const nowLabel = new Date().toISOString().slice(0, 16).replace('T', ' ')
    setState((prev) => ({
      ...prev,
      currentAdminId: admin.id,
      currentMemberId: null,
      adminAccounts: prev.adminAccounts.map((a) =>
        a.id === admin.id ? { ...a, lastLogin: nowLabel } : a,
      ),
    }))
    return { ok: true, admin }
  }

  function logoutAdmin() {
    setState((prev) => ({ ...prev, currentAdminId: null }))
  }

  // --- Actions Espace Membre ---
  function updateMemberAllowedProfile(memberId, updates) {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId
          ? {
              ...m,
              phone: updates.phone ?? m.phone,
              address: updates.address ?? m.address,
              notifyEvents:
                typeof updates.notifyEvents === 'boolean'
                  ? updates.notifyEvents
                  : m.notifyEvents,
              notifyBookstore:
                typeof updates.notifyBookstore === 'boolean'
                  ? updates.notifyBookstore
                  : m.notifyBookstore,
            }
          : m,
      ),
    }))
  }

  function markNotificationRead(notificationId) {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n,
      ),
    }))
  }

  // --- Commandes Librairie (Visiteurs & Membres) ---
  function createOrder({
    bookId,
    quantity,
    customerName,
    customerPhone,
    customerEmail,
    deliveryMode,
    note,
  }) {
    const book = state.books.find((b) => b.id === bookId)
    if (!book) return { ok: false, error: 'Ouvrage introuvable.' }
    const qty = Math.max(1, Number(quantity) || 1)
    const newOrder = {
      id: `ord-${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      quantity: qty,
      totalFcfa: book.priceFcfa * qty,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      memberId: state.currentMemberId || null,
      deliveryMode,
      note: note.trim(),
      status: 'En attente',
      createdAt: new Date().toISOString().slice(0, 10),
    }

    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      notifications: prev.currentMemberId
        ? [
            {
              id: `not-${Date.now()}`,
              memberId: prev.currentMemberId,
              title: 'Demande de commande enregistrée',
              message: `Votre demande pour « ${book.title} » (x${qty}) a bien été transmise à la librairie du CARN.`,
              date: new Date().toISOString().slice(0, 10),
              read: false,
            },
            ...prev.notifications,
          ]
        : prev.notifications,
    }))
    return { ok: true, order: newOrder }
  }

  // --- Formulaire de Contact ---
  function submitContactMessage(payload) {
    const msg = {
      id: `msg-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    setState((prev) => ({
      ...prev,
      contactMessages: [msg, ...prev.contactMessages],
    }))
    return msg
  }

  // --- Actions Administration : Membres ---
  function adminAddMember(memberData) {
    // Prochain numéro = plus grand numéro existant + 1 (évite les codes en double)
    const maxNumber = state.members.reduce((max, m) => {
      const match = /(\d+)$/.exec(m.memberCode || '')
      return match ? Math.max(max, Number(match[1])) : max
    }, 0)
    const nextNumber = maxNumber + 1
    const code = `CARN-M-${String(nextNumber).padStart(3, '0')}`
    const newMember = {
      id: `mem-${Date.now()}`,
      memberCode: code,
      fullName: memberData.fullName.trim(),
      email: memberData.email.trim(),
      phone: memberData.phone.trim(),
      address: memberData.address.trim(),
      department: memberData.department.trim() || 'Assemblée générale',
      joinedAt: memberData.joinedAt || new Date().toISOString().slice(0, 10),
      status: memberData.status || 'Actif',
      notifyEvents: true,
      notifyBookstore: true,
    }
    setState((prev) => ({ ...prev, members: [newMember, ...prev.members] }))
  }

  function adminUpdateMember(memberId, memberData) {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId ? { ...m, ...memberData } : m,
      ),
    }))
  }

  // --- Actions Administration : Programmes & Annonces ---
  function adminSaveEvent(eventData) {
    if (eventData.id) {
      setState((prev) => ({
        ...prev,
        events: prev.events.map((e) =>
          e.id === eventData.id ? { ...e, ...eventData } : e,
        ),
      }))
    } else {
      const created = { ...eventData, id: `evt-${Date.now()}` }
      setState((prev) => ({ ...prev, events: [created, ...prev.events] }))
    }
  }

  function adminDeleteEvent(eventId) {
    setState((prev) => ({
      ...prev,
      events: prev.events.filter((e) => e.id !== eventId),
    }))
  }

  function adminAddAnnouncement(annData) {
    const created = {
      id: `ann-${Date.now()}`,
      title: annData.title.trim(),
      audience: annData.audience || 'Tous les membres',
      category: annData.category || 'Annonce générale',
      content: annData.content.trim(),
      date: new Date().toISOString().slice(0, 10),
      author: currentAdmin ? `${currentAdmin.role} (${currentAdmin.fullName})` : 'Administration CARN',
    }
    setState((prev) => ({
      ...prev,
      announcements: [created, ...prev.announcements],
    }))
  }

  function adminDeleteAnnouncement(annId) {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((a) => a.id !== annId),
    }))
  }

  // --- Actions Administration : Médiathèque audio ---
  function adminSaveAudio(audioData) {
    const clean = {
      title: audioData.title.trim(),
      theme: audioData.theme.trim() || 'Divers',
      speaker: audioData.speaker.trim(),
      date: audioData.date || new Date().toISOString().slice(0, 10),
      duration: audioData.duration?.trim() || '',
      summary: audioData.summary.trim(),
      audioUrl: audioData.audioUrl || '',
    }

    if (audioData.id) {
      setState((prev) => ({
        ...prev,
        teachings: prev.teachings.map((t) =>
          t.id === audioData.id ? { ...t, ...clean } : t,
        ),
      }))
      return
    }

    // Nouvel audio : il est ajouté et une notification « Nouvel enseignement »
    // est publiée automatiquement pour les membres.
    const created = {
      ...clean,
      id: `tch-${Date.now()}`,
      series: clean.theme,
      format: 'Audio',
      keyPoints: [],
    }
    const announcement = {
      id: `ann-${Date.now()}`,
      title: `Nouvel enseignement : « ${created.title} »`,
      audience: 'Tous les membres',
      category: 'Nouvel enseignement',
      content: `${created.speaker} — disponible dès maintenant dans la médiathèque.`,
      date: new Date().toISOString().slice(0, 10),
      author: currentAdmin ? `${currentAdmin.role} (${currentAdmin.fullName})` : 'Administration CARN',
    }
    setState((prev) => ({
      ...prev,
      teachings: [created, ...prev.teachings],
      announcements: [announcement, ...prev.announcements],
    }))
  }

  function adminDeleteAudio(audioId) {
    setState((prev) => ({
      ...prev,
      teachings: prev.teachings.filter((t) => t.id !== audioId),
    }))
  }

  // --- Présences par QR code : retrouve un membre à partir du contenu scanné ---
  // Le QR code d'un membre contient « CARN-MEMBRE:<code membre> ».
  function findMemberByQrValue(rawValue) {
    const value = (rawValue || '').trim()
    const code = value.toUpperCase().startsWith('CARN-MEMBRE:')
      ? value.slice('CARN-MEMBRE:'.length)
      : value
    return (
      state.members.find((m) => m.memberCode.toLowerCase() === code.trim().toLowerCase()) ||
      null
    )
  }

  // --- Actions Administration : Librairie & Commandes ---
  function adminSaveBook(bookData) {
    const stockNum = Math.max(0, Number(bookData.stock) || 0)
    // Stock à 0 : toujours « Épuisé ». Sinon : choix manuel, ou calcul automatique.
    const autoAvailability =
      stockNum === 0 ? 'Épuisé' : stockNum <= 5 ? 'Stock limité' : 'Disponible'
    const availability =
      stockNum === 0 ? 'Épuisé' : bookData.availability || autoAvailability

    if (bookData.id) {
      setState((prev) => ({
        ...prev,
        books: prev.books.map((b) =>
          b.id === bookData.id
            ? { ...b, ...bookData, stock: stockNum, priceFcfa: Number(bookData.priceFcfa), availability }
            : b,
        ),
      }))
    } else {
      const created = {
        ...bookData,
        id: `book-${Date.now()}`,
        stock: stockNum,
        priceFcfa: Number(bookData.priceFcfa),
        availability,
        pages: Number(bookData.pages) || 160,
        year: Number(bookData.year) || 2026,
        theme: bookData.theme || 'navy',
      }
      setState((prev) => ({ ...prev, books: [created, ...prev.books] }))
    }
  }

  function adminUpdateOrderStatus(orderId, status) {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }))
  }

  // --- Actions Administration : Cotisations & Contributions ---
  function adminAddContribution(data) {
    const created = {
      id: `ctr-${Date.now()}`,
      memberId: data.memberId,
      type: data.type,
      amountFcfa: Number(data.amountFcfa) || 0,
      date: data.date || new Date().toISOString().slice(0, 10),
      method: data.method || 'Espèces — Accueil',
      reference: `CARN-FIN-${String(Date.now()).slice(-6)}`,
      note: data.note?.trim() || '',
    }
    setState((prev) => ({
      ...prev,
      contributions: [created, ...prev.contributions],
    }))
  }

  // --- Actions Administration : Présences ---
  function adminRecordAttendance(data) {
    const alreadyRecorded = state.attendance.some(
      (a) => a.memberId === data.memberId && a.eventId === data.eventId,
    )
    if (alreadyRecorded) {
      return {
        ok: false,
        error: 'Une présence est déjà enregistrée pour ce membre à cette activité.',
      }
    }
    const evt = state.events.find((e) => e.id === data.eventId)
    const created = {
      id: `att-${Date.now()}`,
      memberId: data.memberId,
      eventId: data.eventId,
      eventTitle: evt ? evt.title : data.eventTitle || 'Activité CARN',
      date: evt ? evt.date : data.date || new Date().toISOString().slice(0, 10),
      status: data.status || 'Présent',
    }
    setState((prev) => ({
      ...prev,
      attendance: [created, ...prev.attendance],
    }))
    return { ok: true }
  }

  // --- Actions Administration : Gestion des accès individuels ---
  function adminAddAdminAccount(accountData) {
    const created = {
      id: `adm-${Date.now()}`,
      fullName: accountData.fullName.trim(),
      email: accountData.email.trim(),
      role: accountData.role.trim(),
      status: 'Actif',
      permissions: accountData.permissions,
      lastLogin: 'Jamais connecté (invité)',
    }
    setState((prev) => ({
      ...prev,
      adminAccounts: [created, ...prev.adminAccounts],
    }))
  }

  function adminUpdateAdminAccount(accountId, updates) {
    setState((prev) => ({
      ...prev,
      adminAccounts: prev.adminAccounts.map((a) =>
        a.id === accountId ? { ...a, ...updates } : a,
      ),
    }))
  }

  function resetDemoData() {
    localStorage.removeItem(STORAGE_KEY)
    setState(buildDefaultState())
  }

  const value = {
    ...state,
    currentMember,
    currentAdmin,
    loginMember,
    logoutMember,
    loginAdmin,
    logoutAdmin,
    updateMemberAllowedProfile,
    markNotificationRead,
    createOrder,
    submitContactMessage,
    adminAddMember,
    adminUpdateMember,
    adminSaveEvent,
    adminDeleteEvent,
    adminAddAnnouncement,
    adminDeleteAnnouncement,
    adminSaveAudio,
    adminDeleteAudio,
    findMemberByQrValue,
    adminSaveBook,
    adminUpdateOrderStatus,
    adminAddContribution,
    adminRecordAttendance,
    adminAddAdminAccount,
    adminUpdateAdminAccount,
    resetDemoData,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
