import { Link } from 'react-router-dom'
import { Camera, Search, History, TrendingUp, MapPin, Award } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: <Camera size={40} />,
      title: 'AI Scanning',
      description: 'Use your camera to instantly identify minerals, rocks, and gemstones with high accuracy'
    },
    {
      icon: <Search size={40} />,
      title: 'Search Database',
      description: 'Browse thousands of minerals with detailed information and properties'
    },
    {
      icon: <History size={40} />,
      title: 'Scan History',
      description: 'Keep track of all your discoveries with GPS location tagging'
    },
    {
      icon: <TrendingUp size={40} />,
      title: 'Market Prices',
      description: 'Get real-time market values and pricing information'
    },
    {
      icon: <MapPin size={40} />,
      title: 'Location Mapping',
      description: 'See where minerals are commonly found around the world'
    },
    {
      icon: <Award size={40} />,
      title: 'Expert Verification',
      description: 'Get your scans verified by community experts'
    }
  ]

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
  }

  const heroStyle = {
    textAlign: 'center',
    padding: '60px 20px',
    position: 'relative'
  }

  const titleStyle = {
    fontSize: '64px',
    fontWeight: 'bold',
    marginBottom: '16px',
    background: 'linear-gradient(135deg, #00ffff, #7fff00)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: '0 0 30px rgba(0, 255, 255, 0.5)'
  }

  const subtitleStyle = {
    fontSize: '24px',
    color: '#ffffff',
    marginBottom: '40px',
    opacity: 0.9
  }

  const ctaContainerStyle = {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: '80px'
  }

  const primaryButtonStyle = {
    padding: '16px 40px',
    background: 'linear-gradient(135deg, #00ffff, #7fff00)',
    color: '#000000',
    textDecoration: 'none',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: 'bold',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.3s ease',
    border: 'none'
  }

  const secondaryButtonStyle = {
    ...primaryButtonStyle,
    background: 'rgba(255, 255, 255, 0.1)',
    color: '#00ffff',
    border: '2px solid #00ffff'
  }

  const featuresGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
    padding: '20px'
  }

  const featureCardStyle = {
    background: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 255, 255, 0.2)',
    borderRadius: '16px',
    padding: '32px',
    textAlign: 'center',
    transition: 'all 0.3s ease'
  }

  const iconWrapperStyle = {
    width: '80px',
    height: '80px',
    background: 'linear-gradient(135deg, rgba(0, 255, 255, 0.2), rgba(127, 255, 0, 0.2))',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px',
    color: '#00ffff'
  }

  const featureTitleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '12px',
    color: '#ffffff'
  }

  const featureDescStyle = {
    fontSize: '16px',
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.6'
  }

  const statsContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    padding: '40px 20px',
    marginTop: '40px'
  }

  const statCardStyle = {
    background: 'rgba(0, 255, 255, 0.1)',
    border: '1px solid rgba(0, 255, 255, 0.3)',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'center'
  }

  const statNumberStyle = {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: '8px'
  }

  const statLabelStyle = {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.7)'
  }

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <div className="scan-line"></div>
        <h1 style={titleStyle}>X SCAN</h1>
        <p style={subtitleStyle}>AI-Powered Mineral & Object Recognition</p>
        
        <div style={ctaContainerStyle}>
          <Link to="/scan" style={primaryButtonStyle}>
            <Camera size={24} />
            Start Scanning
          </Link>
          <Link to="/search" style={secondaryButtonStyle}>
            <Search size={24} />
            Explore Database
          </Link>
        </div>

        <div style={statsContainerStyle}>
          <div style={statCardStyle}>
            <div style={statNumberStyle}>8+</div>
            <div style={statLabelStyle}>Minerals in Database</div>
          </div>
          <div style={statCardStyle}>
            <div style={statNumberStyle}>95%</div>
            <div style={statLabelStyle}>Accuracy Rate</div>
          </div>
          <div style={statCardStyle}>
            <div style={statNumberStyle}>24/7</div>
            <div style={statLabelStyle}>Available</div>
          </div>
          <div style={statCardStyle}>
            <div style={statNumberStyle}>GPS</div>
            <div style={statLabelStyle}>Location Tracking</div>
          </div>
        </div>
      </div>

      <div style={featuresGridStyle}>
        {features.map((feature, index) => (
          <div key={index} style={featureCardStyle} className="card">
            <div style={iconWrapperStyle}>
              {feature.icon}
            </div>
            <h3 style={featureTitleStyle}>{feature.title}</h3>
            <p style={featureDescStyle}>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}