"use client"

import { create } from "zustand"
import type { Property, ViewHistory, SavedProperty, Appointment, ContactMessage } from "./types"
import { mockProperties } from "./mock-data"

interface PropertyStore {
  properties: Property[]
  viewHistory: ViewHistory[]
  savedProperties: SavedProperty[]
  appointments: Appointment[]
  contactMessages: ContactMessage[]

  // Property actions
  addProperty: (property: Property) => void
  updateProperty: (id: string, updates: Partial<Property>) => void
  deleteProperty: (id: string) => void
  incrementViews: (propertyId: string) => void

  // User actions
  addViewHistory: (userId: string, propertyId: string) => void
  getViewHistory: (userId: string) => Property[]
  toggleSaveProperty: (userId: string, propertyId: string) => void
  getSavedProperties: (userId: string) => Property[]

  // Appointment actions
  createAppointment: (appointment: Omit<Appointment, "id" | "createdAt">) => void
  updateAppointment: (id: string, updates: Partial<Appointment>) => void
  getUserAppointments: (userId: string) => Appointment[]
  getAgentAppointments: (agentId: string) => Appointment[]

  // Contact actions
  createContactMessage: (message: Omit<ContactMessage, "id" | "createdAt">) => void
  updateContactMessage: (id: string, updates: Partial<ContactMessage>) => void
  getContactMessages: () => ContactMessage[]
}

export const usePropertyStore = create<PropertyStore>((set, get) => ({
  properties: mockProperties,
  viewHistory: [],
  savedProperties: [],
  appointments: [],
  contactMessages: [],

  addProperty: (property) =>
    set((state) => ({
      properties: [property, ...state.properties],
    })),

  updateProperty: (id, updates) =>
    set((state) => ({
      properties: state.properties.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p)),
    })),

  deleteProperty: (id) =>
    set((state) => ({
      properties: state.properties.filter((p) => p.id !== id),
    })),

  incrementViews: (propertyId) =>
    set((state) => ({
      properties: state.properties.map((p) => (p.id === propertyId ? { ...p, views: p.views + 1 } : p)),
    })),

  addViewHistory: (userId, propertyId) => {
    const history = get().viewHistory
    const existing = history.find((h) => h.userId === userId && h.propertyId === propertyId)

    if (!existing) {
      set((state) => ({
        viewHistory: [
          ...state.viewHistory,
          {
            id: Date.now().toString(),
            userId,
            propertyId,
            viewedAt: new Date(),
          },
        ],
      }))
    }
  },

  getViewHistory: (userId) => {
    const history = get().viewHistory.filter((h) => h.userId === userId)
    const properties = get().properties
    return history
      .map((h) => properties.find((p) => p.id === h.propertyId))
      .filter((p): p is Property => p !== undefined)
      .slice(0, 10)
  },

  toggleSaveProperty: (userId, propertyId) => {
    const saved = get().savedProperties
    const existing = saved.find((s) => s.userId === userId && s.propertyId === propertyId)

    if (existing) {
      set((state) => ({
        savedProperties: state.savedProperties.filter((s) => s.id !== existing.id),
      }))
    } else {
      set((state) => ({
        savedProperties: [
          ...state.savedProperties,
          {
            id: Date.now().toString(),
            userId,
            propertyId,
            savedAt: new Date(),
          },
        ],
      }))
    }
  },

  getSavedProperties: (userId) => {
    const saved = get().savedProperties.filter((s) => s.userId === userId)
    const properties = get().properties
    return saved.map((s) => properties.find((p) => p.id === s.propertyId)).filter((p): p is Property => p !== undefined)
  },

  createAppointment: (appointment) =>
    set((state) => ({
      appointments: [
        ...state.appointments,
        {
          ...appointment,
          id: Date.now().toString(),
          createdAt: new Date(),
        },
      ],
    })),

  updateAppointment: (id, updates) =>
    set((state) => ({
      appointments: state.appointments.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })),

  getUserAppointments: (userId) => {
    return get().appointments.filter((a) => a.userId === userId)
  },

  getAgentAppointments: (agentId) => {
    return get().appointments.filter((a) => a.agentId === agentId)
  },

  createContactMessage: (message) =>
    set((state) => ({
      contactMessages: [
        ...state.contactMessages,
        {
          ...message,
          id: Date.now().toString(),
          status: "new",
          createdAt: new Date(),
        },
      ],
    })),

  updateContactMessage: (id, updates) =>
    set((state) => ({
      contactMessages: state.contactMessages.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    })),

  getContactMessages: () => get().contactMessages,
}))
