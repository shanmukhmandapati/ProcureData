import { Routes, Route, Navigate } from 'react-router-dom'
import { CommandCentre } from './CommandCentre'
import { SpendAnalytics } from './SpendAnalytics'
import { VendorIntelligence } from './VendorIntelligence'
import { CategoryIntelligence } from './CategoryIntelligence'
import { ContractLifecycle } from './ContractLifecycle'
import { InsightsChatWidget } from './InsightsChatWidget'

export function InsightsLab() {
  return (
    <div className="h-full overflow-hidden relative">
      <Routes>
        <Route path="/" element={<CommandCentre />} />
        <Route path="/spend" element={<SpendAnalytics />} />
        <Route path="/vendors" element={<VendorIntelligence />} />
        <Route path="/categories" element={<CategoryIntelligence />} />
        <Route path="/contracts" element={<ContractLifecycle />} />
        <Route path="*" element={<Navigate to="/insights" replace />} />
      </Routes>

      <InsightsChatWidget />
    </div>
  )
}
