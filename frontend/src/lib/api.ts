import type {
  KPI,
  MonthlySpend,
  Supplier,
  Category,
  Contract,
  InsightCard,
  ChatHistoryItem,
  Notification,
} from './types'
import {
  SEED_KPIS,
  SEED_MONTHLY_SPEND,
  SEED_SUPPLIERS,
  SEED_CATEGORIES,
  SEED_CONTRACTS,
  SEED_INSIGHTS,
  SEED_CHAT_HISTORY,
  SEED_NOTIFICATIONS,
} from './seed-data'

const BASE_URL = 'http://localhost:8000/api'

async function apiFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json = await res.json()
    return json.data ?? json
  } catch {
    return fallback
  }
}

export const api = {
  getKPIs: () => apiFetch<KPI[]>('/kpis', SEED_KPIS),
  getMonthlySpend: () => apiFetch<MonthlySpend[]>('/spend/monthly', SEED_MONTHLY_SPEND),
  getSuppliers: () => apiFetch<Supplier[]>('/suppliers', SEED_SUPPLIERS),
  getCategories: () => apiFetch<Category[]>('/categories', SEED_CATEGORIES),
  getContracts: () => apiFetch<Contract[]>('/contracts', SEED_CONTRACTS),
  getInsights: () => apiFetch<InsightCard[]>('/insights', SEED_INSIGHTS),
  getChatHistory: () => apiFetch<ChatHistoryItem[]>('/chat/history', SEED_CHAT_HISTORY),
  getNotifications: () => apiFetch<Notification[]>('/notifications', SEED_NOTIFICATIONS),
}
