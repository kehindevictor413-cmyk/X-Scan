import { useState, useEffect } from 'react'
import { community, minerals as mineralsApi } from '../api'
import { Users, CheckCircle, MessageSquare, AlertCircle } from 'lucide-react'

export default function Community() {
  const [scans, setScans] = useState([])
  const [minerals, setMinerals] = useState([])
  const [selectedScan, setSelectedScan] = useState(null)
  const [verificationMineral, setVerificationMineral] = useState('')
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [scansRes, mineralsRes] = await Promise.all([
        community.getScans(),
        mineralsApi.getAll()
      ])
      setScans(scansRes.data)
      setMinerals(mineralsRes.data)
    } catch (error) {
      console.error('Failed to load data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    if (!verificationMineral || !selectedScan) return

    setSubmitting(true)
    setMessage('')

    try {
      await community.verify(selectedScan.id, {
        mineralId: verificationMineral,
        comment
      })
      setMessage('Verification submitted successfully!')
      setSelectedScan(null)
      setVerificationMineral('')
      setComment('')
      loadData()
    } catch (error) {
      setMessage('Failed to submit verification')
    } finally {
      setSubmitting(false)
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
    marginBottom: '16px',
    color: '#00ffff',
    textShadow: '0 0 20px rgba(0, 255, 255, 0.5)',
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px'
  }

  const subtitleStyle = {
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: '32px',
    fontSize: '16px'
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px'
  }

  const cardStyle = {
    background: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 255, 255, 0.2)',
    borderRadius: '12px',
    padding: '20px',
    transition: 'all 0.3s ease'
  }

  const mineralNameStyle = {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: '8px'
  }

  const categoryBadgeStyle = {
    display: 'inline-block',
    padding: '4px 12px',
    background: 'rgba(127, 255, 0, 0.2)',
    border: '1px solid #7fff00',
    borderRadius: '12px',
    color: '#7fff00',
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '12px'
  }

  const infoRowStyle = {
    marginBottom: '8px',
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: '14px'
  }

  const confidenceBadgeStyle = (confidence) => ({
    display: 'inline-block',
    padding: '6px 14px',
    background: confidence >= 0.8 ? 'rgba(127, 255, 0, 0.2)' : 'rgba(255, 165, 0, 0.2)',
    border: `1px solid ${confidence >= 0.8 ? '#7fff00' : '#ffa500'}`,
    borderRadius: '12px',
    color: confidence >= 0.8 ? '#7fff00' : '#ffa500',
    fontSize: '13px',
    fontWeight: 'bold',
    marginTop: '12px'
  })

  const buttonStyle = {
    width: '100%',
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #00ffff, #7fff00)',
    color: '#000000',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '12px',
    transition: 'all 0.3s ease'
  }

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px'
  }

  const modalStyle = {
    background: 'rgba(13, 17, 23, 0.95)',
    border: '2px solid #00ffff',
    borderRadius: '16px',
    padding: '32px',
    maxWidth: '500px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto'
  }

  const modalTitleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: '20px',
    textAlign: 'center'
  }

  const inputStyle = {
    width: '100%',
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    color: '#ffffff',
    marginBottom: '16px',
    fontSize: '14px'
  }

  const messageStyle = (isError) => ({
    padding: '12px',
    background: isError ? 'rgba(255, 0, 0, 0.1)' : 'rgba(127, 255, 0, 0.1)',
    border: `1px solid ${isError ? 'rgba(255, 0, 0, 0.3)' : 'rgba(127, 255, 0, 0.3)'}`,
    borderRadius: '8px',
    color: isError ? '#ff4444' : '#7fff00',
    marginBottom: '16px',
    textAlign: 'center'
  })

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '60px 20px',
    color: 'rgba(255, 255, 255, 0.7)'
  }

  if (loading) {
    return (
      <div style={containerStyle}>
        <h1 style={titleStyle}>
          <Users size={32} />
          Community Verification
        </h1>
        <div style={emptyStateStyle}>
          <p>Loading community scans...</p>
        </div>
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>
        <Users size={32} />
        Community Verification
      </h1>
      <p style={subtitleStyle}>
        Help verify mineral identifications from the community
      </p>

      {scans.length === 0 ? (
        <div style={emptyStateStyle}>
          <CheckCircle size={64} color="#7fff00" style={{ marginBottom: '16px' }} />
          <h2 style={{ color: '#ffffff', marginBottom: '8px' }}>All caught up!</h2>
          <p>No scans pending verification at the moment</p>
        </div>
      ) : (
        <div style={gridStyle}>
          {scans.map((scan) => (
            <div key={scan.id} style={cardStyle} className="card">
              <h3 style={mineralNameStyle}>{scan.mineral_name || 'Unknown'}</h3>
              <span style={categoryBadgeStyle}>{scan.category}</span>

              <div style={infoRowStyle}>
                <strong>Scanned by:</strong> {scan.username}
              </div>

              <div style={infoRowStyle}>
                <strong>Date:</strong> {new Date(scan.created_at).toLocaleDateString()}
              </div>

              {scan.location_name && (
                <div style={infoRowStyle}>
                  <strong>Location:</strong> {scan.location_name}
                </div>
              )}

              {scan.notes && (
                <div style={infoRowStyle}>
                  <strong>Notes:</strong> {scan.notes}
                </div>
              )}

              <div style={confidenceBadgeStyle(scan.confidence_score)}>
                AI Confidence: {(scan.confidence_score * 100).toFixed(1)}%
              </div>

              <button
                onClick={() => setSelectedScan(scan)}
                style={buttonStyle}
              >
                <CheckCircle size={16} style={{ display: 'inline', marginRight: '6px' }} />
                Verify This Scan
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedScan && (
        <div style={modalOverlayStyle} onClick={() => setSelectedScan(null)}>
          <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
            <h2 style={modalTitleStyle}>Verify Mineral</h2>

            {message && (
              <div style={messageStyle(message.includes('Failed'))}>
                {message}
              </div>
            )}

            <div style={{ marginBottom: '20px', padding: '16px', background: 'rgba(0, 255, 255, 0.1)', borderRadius: '8px' }}>
              <p style={{ color: '#00ffff', fontWeight: 'bold', marginBottom: '8px' }}>
                Current identification: {selectedScan.mineral_name}
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '14px' }}>
                AI Confidence: {(selectedScan.confidence_score * 100).toFixed(1)}%
              </p>
            </div>

            <form onSubmit={handleVerify}>
              <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontSize: '14px' }}>
                Select Correct Mineral
              </label>
              <select
                value={verificationMineral}
                onChange={(e) => setVerificationMineral(e.target.value)}
                required
                style={inputStyle}
              >
                <option value="">Choose mineral...</option>
                {minerals.map((mineral) => (
                  <option key={mineral.id} value={mineral.id}>
                    {mineral.name} ({mineral.category})
                  </option>
                ))}
              </select>

              <label style={{ display: 'block', color: '#ffffff', marginBottom: '8px', fontSize: '14px' }}>
                <MessageSquare size={16} style={{ display: 'inline', marginRight: '6px' }} />
                Add Comment (Optional)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Explain your verification..."
                style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
              />

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  type="submit"
                  disabled={submitting}
                  style={buttonStyle}
                >
                  {submitting ? 'Submitting...' : 'Submit Verification'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedScan(null)}
                  style={{
                    ...buttonStyle,
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}