import { useLocation, useNavigate, Link } from 'react-router-dom'
import { CheckCircle, AlertTriangle, DollarSign, MapPin, Zap, FileText, Share2 } from 'lucide-react'
import jsPDF from 'jspdf'

export default function ScanResult() {
  const location = useLocation()
  const navigate = useNavigate()
  const scanResult = location.state?.scanResult

  if (!scanResult) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p style={{ color: '#ff4444' }}>No scan result found</p>
        <button onClick={() => navigate('/scan')} style={{ marginTop: '20px' }}>
          Scan Again
        </button>
      </div>
    )
  }

  const { mineral, confidence, alternativeMatches } = scanResult

  const exportToPDF = () => {
    const doc = new jsPDF()
    
    doc.setFontSize(20)
    doc.setTextColor(0, 255, 255)
    doc.text('X SCAN Report', 105, 20, { align: 'center' })
    
    doc.setFontSize(12)
    doc.setTextColor(0, 0, 0)
    doc.text(`Mineral: ${mineral.name}`, 20, 40)
    doc.text(`Category: ${mineral.category}`, 20, 50)
    doc.text(`Confidence: ${(confidence * 100).toFixed(1)}%`, 20, 60)
    doc.text(`Chemical Composition: ${mineral.chemical_composition}`, 20, 70)
    doc.text(`Hardness: ${mineral.hardness} (Mohs: ${mineral.mohs_hardness})`, 20, 80)
    doc.text(`Density: ${mineral.density} g/cm³`, 20, 90)
    doc.text(`Color: ${mineral.color}`, 20, 100)
    doc.text(`Luster: ${mineral.luster}`, 20, 110)
    doc.text(`Market Value: $${mineral.market_value_min} - $${mineral.market_value_max}`, 20, 120)
    doc.text(`Price per gram: $${mineral.price_per_gram}`, 20, 130)
    
    doc.text('Common Uses:', 20, 145)
    doc.setFontSize(10)
    doc.text(mineral.common_uses, 20, 155, { maxWidth: 170 })
    
    doc.setFontSize(12)
    doc.text('Locations:', 20, 175)
    doc.setFontSize(10)
    doc.text(mineral.locations, 20, 185, { maxWidth: 170 })
    
    doc.setFontSize(12)
    doc.text('Safety Information:', 20, 205)
    doc.setFontSize(10)
    doc.text(mineral.safety_info, 20, 215, { maxWidth: 170 })
    
    doc.save(`xscan-${mineral.name}-report.pdf`)
  }

  const containerStyle = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px'
  }

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '40px',
    position: 'relative'
  }

  const confidenceBadgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    background: confidence >= 0.8 ? 'rgba(127, 255, 0, 0.2)' : 'rgba(255, 165, 0, 0.2)',
    border: `2px solid ${confidence >= 0.8 ? '#7fff00' : '#ffa500'}`,
    borderRadius: '50px',
    color: confidence >= 0.8 ? '#7fff00' : '#ffa500',
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '16px'
  }

  const titleStyle = {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#00ffff',
    textShadow: '0 0 20px rgba(0, 255, 255, 0.5)',
    marginBottom: '8px'
  }

  const categoryStyle = {
    fontSize: '20px',
    color: '#7fff00',
    marginBottom: '24px'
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
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  }

  const infoRowStyle = {
    marginBottom: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const labelStyle = {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: '14px'
  }

  const valueStyle = {
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600'
  }

  const warningStyle = {
    background: 'rgba(255, 165, 0, 0.1)',
    border: '1px solid rgba(255, 165, 0, 0.3)',
    borderRadius: '8px',
    padding: '16px',
    color: '#ffa500',
    marginBottom: '16px',
    display: 'flex',
    gap: '12px',
    alignItems: 'start'
  }

  const buttonGroupStyle = {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: '32px'
  }

  const primaryButtonStyle = {
    padding: '14px 28px',
    background: 'linear-gradient(135deg, #00ffff, #7fff00)',
    color: '#000000',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    textDecoration: 'none'
  }

  const secondaryButtonStyle = {
    ...primaryButtonStyle,
    background: 'rgba(255, 255, 255, 0.1)',
    color: '#00ffff',
    border: '2px solid #00ffff'
  }

  return (
    <div style={containerStyle}>
      <div className="scan-line"></div>
      <div style={headerStyle}>
        <div style={confidenceBadgeStyle}>
          {confidence >= 0.8 ? <CheckCircle size={24} /> : <Zap size={24} />}
          {(confidence * 100).toFixed(1)}% Confidence
        </div>
        <h1 style={titleStyle}>{mineral.name}</h1>
        <p style={categoryStyle}>{mineral.category}</p>
      </div>

      <div style={gridStyle}>
        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>
            <Zap size={20} />
            Physical Properties
          </h3>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Chemical Formula</span>
            <span style={valueStyle}>{mineral.chemical_composition}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Color</span>
            <span style={valueStyle}>{mineral.color}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Hardness</span>
            <span style={valueStyle}>{mineral.hardness}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Mohs Scale</span>
            <span style={valueStyle}>{mineral.mohs_hardness}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Density</span>
            <span style={valueStyle}>{mineral.density} g/cm³</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Luster</span>
            <span style={valueStyle}>{mineral.luster}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Streak Test</span>
            <span style={valueStyle}>{mineral.streak_test}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Magnet Test</span>
            <span style={valueStyle}>{mineral.magnet_test}</span>
          </div>
        </div>

        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>
            <DollarSign size={20} />
            Market Information
          </h3>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Market Value</span>
            <span style={valueStyle}>${mineral.market_value_min} - ${mineral.market_value_max}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Price per Gram</span>
            <span style={valueStyle}>${mineral.price_per_gram}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Price per Kg</span>
            <span style={valueStyle}>${(mineral.price_per_gram * 1000).toFixed(2)}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Currency</span>
            <span style={valueStyle}>{mineral.currency}</span>
          </div>
        </div>
      </div>

      <div style={cardStyle}>
        <h3 style={sectionTitleStyle}>
          <MapPin size={20} />
          Locations
        </h3>
        <p style={{ color: '#ffffff', lineHeight: '1.6' }}>{mineral.locations}</p>
      </div>

      <div style={cardStyle} style={{ ...cardStyle, marginTop: '20px' }}>
        <h3 style={sectionTitleStyle}>Common Uses</h3>
        <p style={{ color: '#ffffff', lineHeight: '1.6' }}>{mineral.common_uses}</p>
      </div>

      {mineral.safety_info && (
        <div style={warningStyle}>
          <AlertTriangle size={24} />
          <div>
            <strong>Safety Information:</strong>
            <p style={{ marginTop: '8px' }}>{mineral.safety_info}</p>
          </div>
        </div>
      )}

      {mineral.fake_detection && (
        <div style={cardStyle} style={{ ...cardStyle, marginTop: '20px' }}>
          <h3 style={sectionTitleStyle}>
            <CheckCircle size={20} />
            Authenticity Testing
          </h3>
          <p style={{ color: '#ffffff', lineHeight: '1.6' }}>{mineral.fake_detection}</p>
        </div>
      )}

      {mineral.similar_objects && (
        <div style={cardStyle} style={{ ...cardStyle, marginTop: '20px' }}>
          <h3 style={sectionTitleStyle}>Similar Objects</h3>
          <p style={{ color: '#ffffff', lineHeight: '1.6' }}>{mineral.similar_objects}</p>
        </div>
      )}

      {alternativeMatches && alternativeMatches.length > 0 && (
        <div style={cardStyle} style={{ ...cardStyle, marginTop: '20px' }}>
          <h3 style={sectionTitleStyle}>Alternative Matches</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {alternativeMatches.map((alt, index) => (
              <div key={index} style={infoRowStyle}>
                <span style={valueStyle}>{alt.name}</span>
                <span style={labelStyle}>{(alt.confidence * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={buttonGroupStyle}>
        <button onClick={exportToPDF} style={primaryButtonStyle}>
          <FileText size={20} />
          Export PDF
        </button>
        <Link to={`/mineral/${mineral.id}`} style={secondaryButtonStyle}>
          View Full Details
        </Link>
        <Link to="/scan" style={secondaryButtonStyle}>
          Scan Another
        </Link>
      </div>
    </div>
  )
}