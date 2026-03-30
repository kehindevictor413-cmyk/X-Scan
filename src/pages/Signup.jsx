import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../api'
import { Lock, Mail, User } from 'lucide-react'

export default function Signup({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await auth.signup({ email, password, username })
      onLogin(response.data.user, response.data.token)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  }

  const formContainerStyle = {
    background: 'rgba(0, 0, 0, 0.6)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(0, 255, 255, 0.2)',
    borderRadius: '16px',
    padding: '40px',
    width: '100%',
    maxWidth: '400px',
    boxShadow: '0 10px 50px rgba(0, 255, 255, 0.1)'
  }

  const titleStyle = {
    fontSize: '36px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '8px',
    color: '#00ffff',
    textShadow: '0 0 20px #00ffff'
  }

  const subtitleStyle = {
    textAlign: 'center',
    color: '#7fff00',
    marginBottom: '32px',
    fontSize: '14px'
  }

  const inputGroupStyle = {
    marginBottom: '20px'
  }

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    color: '#ffffff',
    fontSize: '14px'
  }

  const inputWrapperStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 12px 12px 40px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '16px'
  }

  const iconStyle = {
    position: 'absolute',
    left: '12px',
    color: '#00ffff'
  }

  const buttonStyle = {
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #00ffff, #7fff00)',
    color: '#000000',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '8px'
  }

  const errorStyle = {
    background: 'rgba(255, 0, 0, 0.1)',
    border: '1px solid rgba(255, 0, 0, 0.3)',
    color: '#ff4444',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px'
  }

  const linkStyle = {
    textAlign: 'center',
    marginTop: '20px',
    color: '#ffffff'
  }

  const linkTextStyle = {
    color: '#00ffff',
    textDecoration: 'none',
    fontWeight: 'bold'
  }

  return (
    <div style={containerStyle}>
      <div className="scan-line"></div>
      <div style={formContainerStyle}>
        <h1 style={titleStyle}>X SCAN</h1>
        <p style={subtitleStyle}>Join the mineral identification revolution</p>

        {error && <div style={errorStyle}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Username</label>
            <div style={inputWrapperStyle}>
              <User size={18} style={iconStyle} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={inputStyle}
                placeholder="Your name"
              />
            </div>
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Email</label>
            <div style={inputWrapperStyle}>
              <Mail size={18} style={iconStyle} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={inputStyle}
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Password</label>
            <div style={inputWrapperStyle}>
              <Lock size={18} style={iconStyle} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={inputStyle}
                placeholder="••••••••"
                minLength={6}
              />
            </div>
          </div>

          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div style={linkStyle}>
          Already have an account?{' '}
          <Link to="/login" style={linkTextStyle}>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}