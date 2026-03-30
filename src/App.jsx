import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import Scan from './pages/Scan'
import History from './pages/History'
import Search from './pages/Search'
import Community from './pages/Community'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ScanResult from './pages/ScanResult'
import MineralDetail from './pages/MineralDetail'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const login = (userData, token) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div className="animated-bg"></div>
        <div className="scan-line"></div>
        <h1 className="neon-text" style={{ fontSize: '48px', fontWeight: 'bold' }}>X Scan</h1>
        <p style={{ color: '#7fff00' }}>Scan. Identify. Learn.</p>
      </div>
    )
  }

  return (
    <Router>
      <div className="animated-bg"></div>
      <div className="particles">
        {[...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className="particle" 
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>
      <Routes>
        <Route path="/login" element={!user ? <Login onLogin={login} /> : <Navigate to="/" />} />
        <Route path="/signup" element={!user ? <Signup onLogin={login} /> : <Navigate to="/" />} />
        
        <Route path="/" element={user ? <Layout user={user} onLogout={logout} /> : <Navigate to="/login" />}>
          <Route index element={<Home />} />
          <Route path="scan" element={<Scan />} />
          <Route path="scan/result/:id" element={<ScanResult />} />
          <Route path="history" element={<History />} />
          <Route path="search" element={<Search />} />
          <Route path="mineral/:id" element={<MineralDetail />} />
          <Route path="community" element={<Community />} />
          {user?.role === 'admin' && <Route path="admin" element={<Admin />} />}
        </Route>
      </Routes>
    </Router>
  )
}

export default App