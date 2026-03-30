import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { minerals } from '../api'
import { ArrowLeft, Zap, DollarSign, MapPin, AlertTriangle, CheckCircle, TestTube } from 'lucide-react'

export default function MineralDetail() {
  const { id } = useParams()
  const [mineral, setMineral] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMineral()
  }, [id])

  const loadMineral = async () => {
    try {
      const response = await minerals.getById(id)
      setMineral(response.data)
    } catch (error) {
      console.error('Failed to load mineral:', error)
    } finally {
      setLoading(false)
    }
  }

  const containerStyle = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px'
  }

  const backLinkStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: '#00ffff',
    textDecoration: 'none',
    marginBottom: '24px',
    fontSize: '14px'
  }

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '40px'
  }

  const titleStyle = {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#00ffff',
    textShadow: '0 0 20px rgba(0, 255, 255, 0.5)',
    marginBottom: '8px'
  }

  const categoryBadgeStyle = {
    display: 'inline-block',
    padding: '8px 20px',
    background: 'rgba(127, 255, 0, 0.2)',
    border: '2px solid #7fff00',
    borderRadius: '20px',
    color: '#7fff00',
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '16px'
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginBottom: '24px'
  }

  const cardStyle = {
    background: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 255, 255, 0.2)',
    borderRadius: '12px',
    padding: '24px'
  }

  const sectionTitleStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  }

  const propertyRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',
    paddingBottom: '12px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
  }

  const labelStyle = {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: '14px'
  }

  const valueStyle = {
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    textAlign: 'right'
  }

  const textSectionStyle = {
    ...cardStyle,
    marginBottom: '20px'
  }

  const paragraphStyle = {
    color: '#ffffff',
    lineHeight: '1.8',
    fontSize: '16px'
  }

  const warningStyle = {
    background: 'rgba(255, 165, 0, 0.1)',
    border: '1px solid rgba(255, 165, 0, 0.3)',
    borderRadius: '8px',
    padding: '16px',
    color: '#ffa500',
    display: 'flex',
    gap: '12px',
    alignItems: 'start'
  }

  const priceHighlightStyle = {
    background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.2), rgba(127, 255, 0, 0.2))',
    border: '2px solid #00ffff',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'center',
    marginBottom: '24px'
  }

  const priceValueStyle = {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: '8px'
  }

  const priceLabelStyle = {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.7)'
  }

  if (loading) {
    return (
      <div style={containerStyle}>
        <p style={{ textAlign: 'center', color: '#00ffff' }}>Loading...</p>
      </div>
    )
  }

  if (!mineral) {
    return (
      <div style={containerStyle}>
        <p style={{ textAlign: 'center', color: '#ff4444' }}>Mineral not found</p>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Link to="/search" style={backLinkStyle}>
            <ArrowLeft size={16} />
            Back to Search
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      <Link to="/search" style={backLinkStyle}>
        <ArrowLeft size={16} />
        Back to Search
      </Link>

      <div style={headerStyle}>
        <h1 style={titleStyle}>{mineral.name}</h1>
        <div style={categoryBadgeStyle}>{mineral.category}</div>
      </div>

      <div style={priceHighlightStyle}>
        <div style={priceValueStyle}>
          ${mineral.market_value_min} - ${mineral.market_value_max}
        </div>
        <div style={priceLabelStyle}>Market Value ({mineral.currency})</div>
        <div style={{ ...priceValueStyle, fontSize: '24px', marginTop: '12px' }}>
          ${mineral.price_per_gram}/gram
        </div>
        <div style={priceLabelStyle}>
          ${(mineral.price_per_gram * 1000).toFixed(2)}/kilogram
        </div>
      </div>

      <div style={gridStyle}>
        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>
            <Zap size={20} />
            Physical Properties
          </h3>
          <div style={propertyRowStyle}>
            <span style={labelStyle}>Chemical Formula</span>
            <span style={valueStyle}>{mineral.chemical_composition}</span>
          </div>
          <div style={propertyRowStyle}>
            <span style={labelStyle}>Color</span>
            <span style={valueStyle}>{mineral.color}</span>
          </div>
          <div style={propertyRowStyle}>
            <span style={labelStyle}>Hardness</span>
            <span style={valueStyle}>{mineral.hardness}</span>
          </div>
          <div style={propertyRowStyle}>
            <span style={labelStyle}>Mohs Scale</span>
            <span style={valueStyle}>{mineral.mohs_hardness}</span>
          </div>
          <div style={propertyRowStyle}>
            <span style={labelStyle}>Density</span>
            <span style={valueStyle}>{mineral.density} g/cm³</span>
          </div>
          <div style={propertyRowStyle} style={{ ...propertyRowStyle, borderBottom: 'none' }}>
            <span style={labelStyle}>Luster</span>
            <span style={valueStyle}>{mineral.luster}</span>
          </div>
        </div>

        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>
            <TestTube size={20} />
            Testing Methods
          </h3>
          <div style={propertyRowStyle}>
            <span style={labelStyle}>Streak Test</span>
            <span style={valueStyle}>{mineral.streak_test}</span>
          </div>
          <div style={propertyRowStyle}>
            <span style={labelStyle}>Magnet Test</span>
            <span style={valueStyle}>{mineral.magnet_test}</span>
          </div>
          <div style={propertyRowStyle} style={{ ...propertyRowStyle, borderBottom: 'none' }}>
            <span style={labelStyle}>Mohs Hardness</span>
            <span style={valueStyle}>{mineral.mohs_hardness}</span>
          </div>
        </div>
      </div>

      <div style={textSectionStyle}>
        <h3 style={sectionTitleStyle}>
          <MapPin size={20} />
          Common Locations
        </h3>
        <p style={paragraphStyle}>{mineral.locations}</p>
      </div>

      <div style={textSectionStyle}>
        <h3 style={sectionTitleStyle}>Common Uses</h3>
        <p style={paragraphStyle}>{mineral.common_uses}</p>
      </div>

      {mineral.fake_detection && (
        <div style={textSectionStyle}>
          <h3 style={sectionTitleStyle}>
            <CheckCircle size={20} />
            Authenticity Testing
          </h3>
          <p style={paragraphStyle}>{mineral.fake_detection}</p>
        </div>
      )}

      {mineral.similar_objects && (
        <div style={textSectionStyle}>
          <h3 style={sectionTitleStyle}>Similar Objects</h3>
          <p style={paragraphStyle}>{mineral.similar_objects}</p>
        </div>
      )}

      {mineral.safety_info && (
        <div style={warningStyle}>
          <AlertTriangle size={24} style={{ flexShrink: 0 }} />
          <div>
            <strong style={{ display: 'block', marginBottom: '8px', fontSize: '16px' }}>
              Safety Information
            </strong>
            <p style={{ lineHeight: '1.6' }}>{mineral.safety_info}</p>
          </div>
        </div>
      )}
    </div>
  )
}