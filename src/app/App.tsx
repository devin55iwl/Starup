import { BrowserRouter, Routes, Route } from 'react-router'
import { LandingPage } from '../pages/LandingPage'
import { ProcessingPage } from '../pages/ProcessingPage'
import { DashboardPage } from '../pages/DashboardPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/processing" element={<ProcessingPage />} />
        <Route path="/learn" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  )
}
