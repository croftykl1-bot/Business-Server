import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DemoHome from './pages/DemoHome'
import DemoSidebar from './components/DemoSidebar'
import IntakeForm from './pages/IntakeForm'
import Dashboard from './pages/Dashboard'
import FileSharing from './pages/FileSharing'
import Payments from './pages/Payments'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/demo" element={<DemoLayout><DemoHome /></DemoLayout>} />
        <Route path="/demo/intake" element={<DemoLayout><IntakeForm /></DemoLayout>} />
        <Route path="/demo/dashboard" element={<DemoLayout><Dashboard /></DemoLayout>} />
        <Route path="/demo/files" element={<DemoLayout><FileSharing /></DemoLayout>} />
        <Route path="/demo/payments" element={<DemoLayout><Payments /></DemoLayout>} />
      </Routes>
    </BrowserRouter>
  )
}

function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <DemoSidebar />
      <div className="flex-1 overflow-auto bg-gray-50">
        {children}
      </div>
    </div>
  )
}