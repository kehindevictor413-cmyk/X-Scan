import { Outlet, Link, useLocation } from 'react-router-dom'
import { Camera, History, Search, Users, Shield, LogOut, Home } from 'lucide-react'
import LanguageSelector from './LanguageSelector'

export default function Layout({ user, onLogout }) {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const navStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh'
  }

  const headerStyle = {
    background: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(0, 255, 255, 0.2)',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 100
  }

  const logoStyle = {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#00ffff',
    textShadow: '0 0 10px #00ffff',
    textDecoration: 'none'
  }

  const navLinksStyle = {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
    flexWrap: 'wrap'
  }

  const linkStyle = (active) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    borderRadius: '8px',
    textDecoration: 'none',
    color: active ? '#00ffff' : '#ffffff',
    background: active ? 'rgba(0, 255, 255, 0.1)' : 'transparent',
    border: active ? '1px solid #00ffff' : '1px solid transparent',
    transition: 'all 0.3s ease'
  })

  const userInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    color: '#7fff00'
  }

  const logoutButtonStyle = {
    background: 'rgba(255, 0, 0, 0.2)',
    color: '#ff4444',
    border: '1px solid rgba(255, 0, 0, 0.3)',
    padding: '8px 16px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  }

  const mainStyle = {
    flex: 1,
    padding: '24px',
    maxWidth: '1400px',
    width: '100%',
    margin: '0 auto'
  }

  return (
    <div style={navStyle}>
      <header style={headerStyle}>
        <Link to="/" style={logoStyle}>
          X SCAN
        </Link>
        <nav style={navLinksStyle}>
          <Link to="/" style={linkStyle(isActive('/'))}>
            <Home size={20} />
            Home
          </Link>
          <Link to="/scan" style={linkStyle(isActive('/scan'))}>
            <Camera size={20} />
            Scan
          </Link>
          <Link to="/history" style={linkStyle(isActive('/history'))}>
            <History size={20} />
            History
          </Link>
          <Link to="/search" style={linkStyle(isActive('/search'))}>
            <Search size={20} />
            Search
          </Link>
          <Link to="/community" style={linkStyle(isActive('/community'))}>
            <Users size={20} />
            Community
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin" style={linkStyle(isActive('/admin'))}>
              <Shield size={20} />
              Admin
            </Link>
          )}
        </nav>
        <div style={userInfoStyle}>
          <LanguageSelector />
          <span>{user?.username}</span>
          <button onClick={onLogout} style={logoutButtonStyle}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>
      <main style={mainStyle}>
        <Outlet />
      </main>
    </div>
  )
}