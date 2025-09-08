import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { Ideation } from './pages/Ideation'
import { Drafting } from './pages/Drafting'
import { Scheduler } from './pages/Scheduler'
import { Pricing } from './pages/Pricing'

function App() {
  return (
    <ThemeProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ideation" element={<Ideation />} />
          <Route path="/drafting" element={<Drafting />} />
          <Route path="/scheduler" element={<Scheduler />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </AppShell>
    </ThemeProvider>
  )
}

export default App
