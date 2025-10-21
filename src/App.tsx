import { Route, Routes } from 'react-router-dom'

import { Navbar } from '@/components/navbar'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Settings from '@/pages/Settings'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        <div className="container">© {new Date().getFullYear()} PracticeHub</div>
      </footer>
    </div>
  )
}

export default App
