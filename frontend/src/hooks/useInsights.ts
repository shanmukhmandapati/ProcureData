import {
  SEED_KPIS,
  SEED_MONTHLY_SPEND,
  SEED_SUPPLIERS,
  SEED_CATEGORIES,
  SEED_CONTRACTS,
  SEED_INSIGHTS,
  SEED_CHAT_HISTORY,
  SEED_NOTIFICATIONS,
} from '../lib/seed-data'
import type {
  KPI,
  MonthlySpend,
  Supplier,
  Category,
  Contract,
  InsightCard,
  ChatHistoryItem,
  Notification,
} from '../lib/types'

// These hooks return seed data directly — no network calls needed for the demo.
// The interface matches what components expect: { data: T }.

function seedHook<T>(data: T): { data: T; isLoading: false; error: null } {
  return { data, isLoading: false, error: null }
}

export function useKPIs() {
  return seedHook<KPI[]>(SEED_KPIS)
}

export function useMonthlySpend() {
  return seedHook<MonthlySpend[]>(SEED_MONTHLY_SPEND)
}

export function useSuppliers() {
  return seedHook<Supplier[]>(SEED_SUPPLIERS)
}

export function useCategories() {
  return seedHook<Category[]>(SEED_CATEGORIES)
}

export function useContracts() {
  return seedHook<Contract[]>(SEED_CONTRACTS)
}

export function useInsightCards() {
  return seedHook<InsightCard[]>(SEED_INSIGHTS)
}

export function useChatHistory() {
  return seedHook<ChatHistoryItem[]>(SEED_CHAT_HISTORY)
}

export function useNotifications() {
  return seedHook<Notification[]>(SEED_NOTIFICATIONS)
}
