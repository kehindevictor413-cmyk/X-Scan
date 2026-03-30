import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, Upload, MapPin, Loader } from 'lucide-react'
import { scans } from '../api'

export default function Scan() {
  const [scanning, setScanning] = useState(false)
  const [useCamera, setUseCamera] = useState(false)
  const [preview, setPreview] = useState(null)
  const [location, setLocation] = useState(null)
  const [locationName, setLocationName] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
        },
        (err) => console.log('Location error:', err)
      )
    }
  }, [])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setUseCamera(true)
      }
    } catch (err) {
      setError('Camera access denied. Please allow camera permissions.')
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks()
      tracks.forEach(track => track.stop())
      videoRef.current.srcObject = null
      setUseCamera(false)
    }
  }

  const captureImage = () => {
    const canvas = canvasRef.current
    const video = videoRef.current
    
    if (canvas && video) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0)
      
      canvas.toBlob((blob) => {
        setPreview(URL.createObjectURL(blob))
        const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' })
        handleScan(file)
      }, 'image/jpeg', 0.95)
      
      stopCamera()
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setPreview(URL.createObjectURL(file))
      handleScan(file)
    }
  }

  const handleScan = async (file) => {
    setScanning(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('image', file)
      if (location) {
        formData.append('latitude', location.latitude)
        formData.append('longitude', location.longitude)
      }
      if (locationName) {
        formData.append('location_name', locationName)
      }
      if (notes) {
        formData.append('notes', notes)
      }

      const response = await scans.create(formData)
      navigate(`/scan/result/${response.data.scanId}`, { 
        state: { scanResult: response.data } 
      })
    } catch (err) {
      setError(err.response?.data?.error || 'Scan failed. Please try again.')
      setScanning(false)
    }
  }

  const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px'
  }

  const titleStyle = {
    fontSize: '32px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '32px',
    color: '#00ffff',
    textShadow: '0 0 20px rgba(0, 255, 255, 0.5)'
  }

  const scanAreaStyle = {
    position: 'relative',
    background: 'rgba(0, 0, 0, 0.6)',
    border: '2px solid #00ffff',
    borderRadius: '16px',
    padding: '40px',
    textAlign: 'center',
    minHeight: '400px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '24px'
  }

  const videoStyle = {
    width: '100%',
    maxWidth: '600px',
    borderRadius: '12px',
    marginBottom: '20px'
  }

  const previewStyle = {
    width: '100%',
    maxWidth: '600px',
    borderRadius: '12px',
    marginBottom: '20px'
  }

  const buttonGroupStyle = {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: '20px'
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
    transition: 'all 0.3s ease'
  }

  const secondaryButtonStyle = {
    ...primaryButtonStyle,
    background: 'rgba(255, 255, 255, 0.1)',
    color: '#00ffff',
    border: '2px solid #00ffff'
  }

  const inputStyle = {
    width: '100%',
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    color: '#ffffff',
    marginBottom: '16px'
  }

  const errorStyle = {
    background: 'rgba(255, 0, 0, 0.1)',
    border: '1px solid rgba(255, 0, 0, 0.3)',
    color: '#ff4444',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '16px'
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Scan Mineral</h1>

      {error && <div style={errorStyle}>{error}</div>}

      <div style={scanAreaStyle}>
        {scanning && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div className="scan-line"></div>
            <Loader size={48} color="#00ffff" style={{ animation: 'spin 1s linear infinite' }} />
            <p style={{ color: '#00ffff', fontSize: '18px' }}>Analyzing image...</p>
          </div>
        )}

        {!scanning && !useCamera && !preview && (
          <>
            <Camera size={64} color="#00ffff" style={{ marginBottom: '24px' }} />
            <h2 style={{ color: '#ffffff', marginBottom: '16px' }}>Choose Scan Method</h2>
            <div style={buttonGroupStyle}>
              <button onClick={startCamera} style={primaryButtonStyle}>
                <Camera size={20} />
                Use Camera
              </button>
              <button onClick={() => fileInputRef.current?.click()} style={secondaryButtonStyle}>
                <Upload size={20} />
                Upload Image
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </>
        )}

        {useCamera && (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={videoStyle}
            />
            <div style={buttonGroupStyle}>
              <button onClick={captureImage} style={primaryButtonStyle}>
                <Camera size={20} />
                Capture
              </button>
              <button onClick={stopCamera} style={secondaryButtonStyle}>
                Cancel
              </button>
            </div>
          </>
        )}

        {preview && !scanning && (
          <img src={preview} alt="Preview" style={previewStyle} />
        )}

        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <h3 style={{ color: '#00ffff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MapPin size={20} />
          Additional Information
        </h3>
        
        <input
          type="text"
          placeholder="Location name (optional)"
          value={locationName}
          onChange={(e) => setLocationName(e.target.value)}
          style={inputStyle}
        />

        <textarea
          placeholder="Add notes about this scan (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
        />

        {location && (
          <p style={{ color: '#7fff00', fontSize: '14px' }}>
            GPS: {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
          </p>
        )}
      </div>
    </div>
  )
}