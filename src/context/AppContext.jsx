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

const STORAGE_KEY = 'carn_demo_state_v1'

function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return JSON.parse(saved)
    }
  } catch {
    // Ignorer les erreurs de stockage local
  }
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

export function AppProvider({ children }) {
  const [state, setState] = useState(getInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignorer si localStorage indisponible
    }
  }, [state])

  const currentMember = useMemo(
    () => state.members.find((m) => m.id === state.currentMemberId) || null,
    [state.members, state.currentMemberId],
  )

  const currentAdmin = useMemo(
    () => state.adminAccounts.find((a) => a.id === state.currentAdminId) || null,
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
    const nextNumber = state.members.length + 1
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

  // --- Actions Administration : Librairie & Commandes ---
  function adminSaveBook(bookData) {
    const stockNum = Math.max(0, Number(bookData.stock) || 0)
    const availability =
      bookData.availability ||
      (stockNum === 0 ? 'Épuisé' : stockNum <= 5 ? 'Stock limité' : 'Disponible')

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
    setState({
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
    })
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
