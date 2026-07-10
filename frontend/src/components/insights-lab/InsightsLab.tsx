import { Component, type ReactNode } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { CommandCentre } from './CommandCentre'
import { SpendAnalytics } from './SpendAnalytics'
import { VendorIntelligence } from './VendorIntelligence'
import { CategoryIntelligence } from './CategoryIntelligence'
import { ContractLifecycle } from './ContractLifecycle'
import { InsightsChatWidget } from './InsightsChatWidget'

class InsightsErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[InsightsLab]', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="h-full flex items-center justify-center bg-[var(--bg)]">
          <div className="text-center max-w-sm px-6">
            <p className="text-sm font-semibold text-[var(--text)] mb-2">Something went wrong</p>
            <p className="text-xs text-[var(--text-muted)] mb-4">
              {(this.state.error as Error).message}
            </p>
            <button
              onClick={() => this.setState({ error: null })}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-[var(--brand-blue)] text-white hover:bg-blue-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export function InsightsLab() {
  return (
    <div className="h-full overflow-hidden relative">
      <InsightsErrorBoundary>
        <Routes>
          <Route path="/" element={<CommandCentre />} />
          <Route path="/spend" element={<SpendAnalytics />} />
          <Route path="/vendors" element={<VendorIntelligence />} />
          <Route path="/categories" element={<CategoryIntelligence />} />
          <Route path="/contracts" element={<ContractLifecycle />} />
          <Route path="*" element={<Navigate to="/insights" replace />} />
        </Routes>
      </InsightsErrorBoundary>

      <InsightsChatWidget />
    </div>
  )
}
