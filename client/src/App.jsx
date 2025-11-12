import { Routes, Route, NavLink } from 'react-router-dom'
import POS from './pages/POS'
import AdminPage from './pages/AdminPage'
import ReportsPage from './pages/ReportsPage'
import Landing from './pages/Landing'
import { Toaster } from 'react-hot-toast'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="sticky top-0 z-20 shadow">
        <div className="bg-gradient-to-r from-slate-900 via-zinc-900 to-black border-b border-amber-500/30">
          <div className="max-w-6xl mx-auto px-4 py-3 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="logo.svg" alt="logo" className="w-8 h-8"/>
              <div className="font-semibold tracking-wide">Restaurant</div>
            </div>
            <nav className="flex gap-2">
              <NavLink to="/" end className={({isActive}) => `px-3 py-2 rounded-md transition ${isActive ? 'bg-amber-300 text-black' : 'hover:text-amber-200'}`}>Home</NavLink>
              <NavLink to="/pos" className={({isActive}) => `px-3 py-2 rounded-md transition ${isActive ? 'bg-amber-300 text-black' : 'hover:text-amber-200'}`}>Take Orders</NavLink>
              <NavLink to="/admin" className={({isActive}) => `px-3 py-2 rounded-md transition ${isActive ? 'bg-amber-300 text-black' : 'hover:text-amber-200'}`}>Manage Menu</NavLink>
              <NavLink to="/reports" className={({isActive}) => `px-3 py-2 rounded-md transition ${isActive ? 'bg-amber-300 text-black' : 'hover:text-amber-200'}`}>Reports</NavLink>
            </nav>
          </div>
        </div>
      </header>
      <main className="p-0 flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/pos" element={<POS />} />
          <Route path="/admin" element={<div className="max-w-5xl mx-auto p-4"><AdminPage /></div>} />
          <Route path="/reports" element={<div className="max-w-5xl mx-auto p-4"><ReportsPage /></div>} />
        </Routes>
      </main>
      <footer className="mt-10 border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600 text-center">© 2025 Restaurant</div>
      </footer>
      <Toaster position="top-right" toastOptions={{ style: { fontSize: '14px' } }} />
    </div>
  )
}
