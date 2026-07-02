import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'

export function useKPIs() {
  return useQuery({
    queryKey: ['kpis'],
    queryFn: api.getKPIs,
    staleTime: 5 * 60 * 1000,
  })
}

export function useMonthlySpend() {
  return useQuery({
    queryKey: ['spend', 'monthly'],
    queryFn: api.getMonthlySpend,
    staleTime: 5 * 60 * 1000,
  })
}

export function useSuppliers() {
  return useQuery({
    queryKey: ['suppliers'],
    queryFn: api.getSuppliers,
    staleTime: 5 * 60 * 1000,
  })
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: api.getCategories,
    staleTime: 5 * 60 * 1000,
  })
}

export function useContracts() {
  return useQuery({
    queryKey: ['contracts'],
    queryFn: api.getContracts,
    staleTime: 5 * 60 * 1000,
  })
}

export function useInsightCards() {
  return useQuery({
    queryKey: ['insights'],
    queryFn: api.getInsights,
    staleTime: 5 * 60 * 1000,
  })
}

export function useChatHistory() {
  return useQuery({
    queryKey: ['chat', 'history'],
    queryFn: api.getChatHistory,
    staleTime: 60 * 1000,
  })
}

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: api.getNotifications,
    staleTime: 60 * 1000,
  })
}
