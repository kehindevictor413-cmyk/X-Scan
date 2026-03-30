import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { scans } from '../api'
import { MapPin, Calendar, CheckCircle, Clock } from 'lucide-react'

export default function History() {
  const [scanHistory, setScanHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    try {
      const response = await scans.getHistory()
      setScanHistory(response.data)
    } catch (error) {
      console.error('Failed to load history:', error)
    } finally {
      setLoading(false)
    }
  }

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  }

  const titleStyle = {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '32px',
    color: '#00ffff',
    textShadow: '0 0 20px rgba(0, 255, 255, 0.5)',
    textAlign: 'center'
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px'
  }

  const cardStyle = {
    background: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 255, 255, 0.2)',
    borderRadius: '12px',
    padding: '20px',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'block',
    color: 'inherit'
  }

  const mineralNameStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: '8px'
  }

  const categoryStyle = {
    fontSize: '14px',
    color: '#7fff00',
    marginBottom: '16px'
  }

  const infoRowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: '14px'
  }

  const confidenceBadgeStyle = (confidence) => ({
    display: 'inline-block',
    padding: '4px 12px',
    background: confidence >= 0.8 ? 'rgba(127, 255, 0, 0.2)' : 'rgba(255, 165, 0, 0.2)',
    border: `1px solid ${confidence >= 0.8 ? '#7fff00' : '#ffa500'}`,
    borderRadius: '12px',
    color: confidence >= 0.8 ? '#7fff00' : '#ffa500',
    fontSize: '12px',
    fontWeight: 'bold',
    marginTop: '12px'
  })

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '60px 20px',
    color: 'rgba(255, 255, 255, 0.7)'
  }

  const linkButtonStyle = {
    display: 'inline-block',
    marginTop: '20px',
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #00ffff, #7fff00)',
    color: '#000000',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: 'bold'
  }

  if (loading) {
    return (
      <div style={containerStyle}>
        <h1 style={titleStyle}>Scan History</h1>
        <div style={emptyStateStyle}>
          <Clock size={48} color="#00ffff" style={{ marginBottom: '16px' }} />
          <p>Loading your scan history...</p>
        </div>
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Scan History</h1>

      {scanHistory.length === 0 ? (
        <div style={emptyStateStyle}>
          <Clock size={64} color="#00ffff" style={{ marginBottom: '16px' }} />
          <h2 style={{ color: '#ffffff', marginBottom: '8px' }}>No scans yet</h2>
          <p>Start scanning minerals to build your history!</p>
          <Link to="/scan" style={linkButtonStyle}>
            Start Scanning
          </Link>
        </div>
      ) : (
        <div style={gridStyle}>
          {scanHistory.map((scan) => (
            <Link
              key={scan.id}
              to={`/mineral/${scan.mineral_id}`}
              style={cardStyle}
              className="card"
            >
              <h3 style={mineralNameStyle}>{scan.mineral_name}</h3>
              <p style={categoryStyle}>{scan.category}</p>

              <div style={infoRowStyle}>
                <Calendar size={16} />
                {new Date(scan.created_at).toLocaleDateString()} at{' '}
                {new Date(scan.created_at).toLocaleTimeString()}
              </div>

              {scan.location_name && (
                <div style={infoRowStyle}>
                  <MapPin size={16} />
                  {scan.location_name}
                </div>
              )}

              {scan.latitude && scan.longitude && (
                <div style={infoRowStyle}>
                  <MapPin size={16} />
                  {scan.latitude.toFixed(4)}, {scan.longitude.toFixed(4)}
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={confidenceBadgeStyle(scan.confidence_score)}>
                  {(scan.confidence_score * 100).toFixed(1)}% Match
                </div>
                {scan.verified && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#7fff00' }}>
                    <CheckCircle size={16} />
                    <span style={{ fontSize: '12px' }}>Verified</span>
                  </div>
                )}
              </div>

              {scan.notes && (
                <p style={{ 
                  marginTop: '12px', 
                  color: 'rgba(255, 255, 255, 0.6)', 
                  fontSize: '12px',
                  fontStyle: 'italic' 
                }}>
                  {scan.notes}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}