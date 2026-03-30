import { useState, useEffect } from 'react'
import { admin, minerals as mineralsApi } from '../api'
import { Shield, Plus, Edit, Trash2, TrendingUp, Users, Database, CheckCircle } from 'lucide-react'

export default function Admin() {
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState(null)
  const [minerals, setMinerals] = useState([])
  const [editingMineral, setEditingMineral] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    category: 'Mineral',
    chemical_composition: '',
    color: '',
    hardness: '',
    density: '',
    luster: '',
    common_uses: '',
    locations: '',
    safety_info: '',
    similar_objects: '',
    market_value_min: '',
    market_value_max: '',
    price_per_gram: '',
    mohs_hardness: '',
    streak_test: '',
    magnet_test: '',
    fake_detection: ''
  })

  useEffect(() => {
    loadStats()
    loadMinerals()
  }, [])

  const loadStats = async () => {
    try {
      const response = await admin.getStats()
      setStats(response.data)
    } catch (error) {
      console.error('Failed to load stats:', error)
    }
  }

  const loadMinerals = async () => {
    try {
      const response = await mineralsApi.getAll()
      setMinerals(response.data)
    } catch (error) {
      console.error('Failed to load minerals:', error)
    }
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    try {
      if (editingMineral) {
        await admin.updateMineral(editingMineral.id, formData)
        setMessage('Mineral updated successfully!')
      } else {
        await admin.createMineral(formData)
        setMessage('Mineral created successfully!')
      }
      setShowForm(false)
      setEditingMineral(null)
      resetForm()
      loadMinerals()
      loadStats()
    } catch (error) {
      setMessage('Operation failed: ' + (error.response?.data?.error || 'Unknown error'))
    }
  }

  const handleEdit = (mineral) => {
    setEditingMineral(mineral)
    setFormData({
      name: mineral.name,
      category: mineral.category,
      chemical_composition: mineral.chemical_composition,
      color: mineral.color,
      hardness: mineral.hardness,
      density: mineral.density,
      luster: mineral.luster,
      common_uses: mineral.common_uses,
      locations: mineral.locations,
      safety_info: mineral.safety_info,
      similar_objects: mineral.similar_objects,
      market_value_min: mineral.market_value_min,
      market_value_max: mineral.market_value_max,
      price_per_gram: mineral.price_per_gram,
      mohs_hardness: mineral.mohs_hardness,
      streak_test: mineral.streak_test,
      magnet_test: mineral.magnet_test,
      fake_detection: mineral.fake_detection
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this mineral?')) return

    try {
      await admin.deleteMineral(id)
      setMessage('Mineral deleted successfully!')
      loadMinerals()
      loadStats()
    } catch (error) {
      setMessage('Delete failed: ' + (error.response?.data?.error || 'Unknown error'))
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'Mineral',
      chemical_composition: '',
      color: '',
      hardness: '',
      density: '',
      luster: '',
      common_uses: '',
      locations: '',
      safety_info: '',
      similar_objects: '',
      market_value_min: '',
      market_value_max: '',
      price_per_gram: '',
      mohs_hardness: '',
      streak_test: '',
      magnet_test: '',
      fake_detection: ''
    })
  }

  const containerStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '20px'
  }

  const titleStyle = {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '32px',
    color: '#00ffff',
    textShadow: '0 0 20px rgba(0, 255, 255, 0.5)',
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px'
  }

  const tabsStyle = {
    display: 'flex',
    gap: '12px',
    marginBottom: '32px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  }

  const tabStyle = (active) => ({
    padding: '12px 24px',
    background: active ? 'linear-gradient(135deg, #00ffff, #7fff00)' : 'rgba(255, 255, 255, 0.05)',
    color: active ? '#000000' : '#ffffff',
    border: active ? 'none' : '1px solid rgba(0, 255, 255, 0.3)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease'
  })

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '32px'
  }

  const statCardStyle = {
    background: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(10px)',
    border: '2px solid rgba(0, 255, 255, 0.3)',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'center'
  }

  const statIconStyle = {
    marginBottom: '12px',
    color: '#00ffff'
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

  const buttonStyle = {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #00ffff, #7fff00)',
    color: '#000000',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '20px'
  }

  const tableStyle = {
    width: '100%',
    background: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 255, 255, 0.2)',
    borderRadius: '12px',
    overflow: 'hidden'
  }

  const tableHeaderStyle = {
    background: 'rgba(0, 255, 255, 0.1)',
    borderBottom: '1px solid rgba(0, 255, 255, 0.3)'
  }

  const thStyle = {
    padding: '16px',
    textAlign: 'left',
    color: '#00ffff',
    fontWeight: 'bold',
    fontSize: '14px'
  }

  const tdStyle = {
    padding: '16px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#ffffff',
    fontSize: '14px'
  }

  const actionButtonStyle = {
    padding: '6px 12px',
    background: 'rgba(0, 255, 255, 0.2)',
    border: '1px solid #00ffff',
    borderRadius: '6px',
    color: '#00ffff',
    cursor: 'pointer',
    marginRight: '8px',
    fontSize: '12px'
  }

  const deleteButtonStyle = {
    ...actionButtonStyle,
    background: 'rgba(255, 0, 0, 0.2)',
    border: '1px solid #ff4444',
    color: '#ff4444'
  }

  const formStyle = {
    background: 'rgba(0, 0, 0, 0.6)',
    border: '2px solid #00ffff',
    borderRadius: '12px',
    padding: '32px',
    marginBottom: '32px'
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

  const labelStyle = {
    display: 'block',
    color: '#00ffff',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: 'bold'
  }

  const gridFormStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  }

  const messageStyle = (isError) => ({
    padding: '12px',
    background: isError ? 'rgba(255, 0, 0, 0.1)' : 'rgba(127, 255, 0, 0.1)',
    border: `1px solid ${isError ? 'rgba(255, 0, 0, 0.3)' : 'rgba(127, 255, 0, 0.3)'}`,
    borderRadius: '8px',
    color: isError ? '#ff4444' : '#7fff00',
    marginBottom: '20px',
    textAlign: 'center'
  })

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>
        <Shield size={32} />
        Admin Dashboard
      </h1>

      <div style={tabsStyle}>
        <button
          onClick={() => setActiveTab('overview')}
          style={tabStyle(activeTab === 'overview')}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('minerals')}
          style={tabStyle(activeTab === 'minerals')}
        >
          Manage Minerals
        </button>
      </div>

      {message && (
        <div style={messageStyle(message.includes('failed'))}>
          {message}
        </div>
      )}

      {activeTab === 'overview' && stats && (
        <div style={statsGridStyle}>
          <div style={statCardStyle} className="card">
            <div style={statIconStyle}>
              <Users size={48} />
            </div>
            <div style={statNumberStyle}>{stats.totalUsers}</div>
            <div style={statLabelStyle}>Total Users</div>
          </div>

          <div style={statCardStyle} className="card">
            <div style={statIconStyle}>
              <Database size={48} />
            </div>
            <div style={statNumberStyle}>{stats.totalMinerals}</div>
            <div style={statLabelStyle}>Minerals in Database</div>
          </div>

          <div style={statCardStyle} className="card">
            <div style={statIconStyle}>
              <TrendingUp size={48} />
            </div>
            <div style={statNumberStyle}>{stats.totalScans}</div>
            <div style={statLabelStyle}>Total Scans</div>
          </div>

          <div style={statCardStyle} className="card">
            <div style={statIconStyle}>
              <CheckCircle size={48} />
            </div>
            <div style={statNumberStyle}>{stats.verifiedScans}</div>
            <div style={statLabelStyle}>Verified Scans</div>
          </div>
        </div>
      )}

      {activeTab === 'minerals' && (
        <>
          <button
            onClick={() => {
              setShowForm(!showForm)
              setEditingMineral(null)
              resetForm()
            }}
            style={buttonStyle}
          >
            <Plus size={20} />
            {showForm ? 'Cancel' : 'Add New Mineral'}
          </button>

          {showForm && (
            <form onSubmit={handleSubmit} style={formStyle}>
              <h3 style={{ color: '#00ffff', marginBottom: '24px', fontSize: '20px' }}>
                {editingMineral ? 'Edit Mineral' : 'Add New Mineral'}
              </h3>

              <div style={gridFormStyle}>
                <div>
                  <label style={labelStyle}>Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    style={inputStyle}
                  >
                    <option value="Mineral">Mineral</option>
                    <option value="Metal">Metal</option>
                    <option value="Gemstone">Gemstone</option>
                    <option value="Rock">Rock</option>
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>Chemical Composition</label>
                  <input
                    type="text"
                    name="chemical_composition"
                    value={formData.chemical_composition}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Color</label>
                  <input
                    type="text"
                    name="color"
                    value={formData.color}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Hardness</label>
                  <input
                    type="number"
                    step="0.1"
                    name="hardness"
                    value={formData.hardness}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Density (g/cm³)</label>
                  <input
                    type="number"
                    step="0.01"
                    name="density"
                    value={formData.density}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Luster</label>
                  <input
                    type="text"
                    name="luster"
                    value={formData.luster}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Mohs Hardness</label>
                  <input
                    type="text"
                    name="mohs_hardness"
                    value={formData.mohs_hardness}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Market Value Min ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    name="market_value_min"
                    value={formData.market_value_min}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Market Value Max ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    name="market_value_max"
                    value={formData.market_value_max}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Price per Gram ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    name="price_per_gram"
                    value={formData.price_per_gram}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Streak Test</label>
                  <input
                    type="text"
                    name="streak_test"
                    value={formData.streak_test}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Magnet Test</label>
                  <input
                    type="text"
                    name="magnet_test"
                    value={formData.magnet_test}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Common Uses</label>
                <textarea
                  name="common_uses"
                  value={formData.common_uses}
                  onChange={handleInputChange}
                  style={{ ...inputStyle, minHeight: '80px' }}
                />
              </div>

              <div>
                <label style={labelStyle}>Locations</label>
                <textarea
                  name="locations"
                  value={formData.locations}
                  onChange={handleInputChange}
                  style={{ ...inputStyle, minHeight: '80px' }}
                />
              </div>

              <div>
                <label style={labelStyle}>Safety Information</label>
                <textarea
                  name="safety_info"
                  value={formData.safety_info}
                  onChange={handleInputChange}
                  style={{ ...inputStyle, minHeight: '80px' }}
                />
              </div>

              <div>
                <label style={labelStyle}>Similar Objects</label>
                <textarea
                  name="similar_objects"
                  value={formData.similar_objects}
                  onChange={handleInputChange}
                  style={{ ...inputStyle, minHeight: '80px' }}
                />
              </div>

              <div>
                <label style={labelStyle}>Fake Detection</label>
                <textarea
                  name="fake_detection"
                  value={formData.fake_detection}
                  onChange={handleInputChange}
                  style={{ ...inputStyle, minHeight: '80px' }}
                />
              </div>

              <button type="submit" style={buttonStyle}>
                {editingMineral ? 'Update Mineral' : 'Create Mineral'}
              </button>
            </form>
          )}

          <div style={tableStyle}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={tableHeaderStyle}>
                <tr>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Category</th>
                  <th style={thStyle}>Hardness</th>
                  <th style={thStyle}>Price/gram</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {minerals.map((mineral) => (
                  <tr key={mineral.id}>
                    <td style={tdStyle}>{mineral.name}</td>
                    <td style={tdStyle}>{mineral.category}</td>
                    <td style={tdStyle}>{mineral.hardness}</td>
                    <td style={tdStyle}>${mineral.price_per_gram}</td>
                    <td style={tdStyle}>
                      <button onClick={() => handleEdit(mineral)} style={actionButtonStyle}>
                        <Edit size={14} style={{ display: 'inline', marginRight: '4px' }} />
                        Edit
                      </button>
                      <button onClick={() => handleDelete(mineral.id)} style={deleteButtonStyle}>
                        <Trash2 size={14} style={{ display: 'inline', marginRight: '4px' }} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}