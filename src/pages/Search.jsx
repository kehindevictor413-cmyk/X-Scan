import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { minerals } from '../api'
import { Search as SearchIcon, Filter } from 'lucide-react'

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadMinerals()
  }, [searchQuery, category])

  const loadMinerals = async () => {
    setLoading(true)
    try {
      const response = await minerals.getAll({ search: searchQuery, category })
      setResults(response.data)
    } catch (error) {
      console.error('Failed to load minerals:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['Mineral', 'Metal', 'Gemstone', 'Rock']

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

  const searchBarStyle = {
    display: 'flex',
    gap: '16px',
    marginBottom: '32px',
    flexWrap: 'wrap'
  }

  const searchInputWrapperStyle = {
    position: 'relative',
    flex: '1',
    minWidth: '250px'
  }

  const searchInputStyle = {
    width: '100%',
    padding: '14px 14px 14px 44px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '2px solid rgba(0, 255, 255, 0.3)',
    borderRadius: '10px',
    color: '#ffffff',
    fontSize: '16px',
    outline: 'none',
    transition: 'all 0.3s ease'
  }

  const searchIconStyle = {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#00ffff'
  }

  const filterWrapperStyle = {
    position: 'relative',
    minWidth: '200px'
  }

  const selectStyle = {
    width: '100%',
    padding: '14px 14px 14px 44px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '2px solid rgba(0, 255, 255, 0.3)',
    borderRadius: '10px',
    color: '#ffffff',
    fontSize: '16px',
    outline: 'none',
    cursor: 'pointer'
  }

  const filterIconStyle = {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#00ffff',
    pointerEvents: 'none'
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
    padding: '24px',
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

  const propertyStyle = {
    marginBottom: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '14px'
  }

  const labelStyle = {
    color: 'rgba(255, 255, 255, 0.7)'
  }

  const valueStyle = {
    color: '#ffffff',
    fontWeight: '600'
  }

  const priceStyle = {
    marginTop: '16px',
    padding: '12px',
    background: 'rgba(0, 255, 255, 0.1)',
    borderRadius: '8px',
    textAlign: 'center',
    color: '#00ffff',
    fontSize: '16px',
    fontWeight: 'bold'
  }

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '60px 20px',
    color: 'rgba(255, 255, 255, 0.7)'
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Search Minerals</h1>

      <div style={searchBarStyle}>
        <div style={searchInputWrapperStyle}>
          <SearchIcon size={20} style={searchIconStyle} />
          <input
            type="text"
            placeholder="Search minerals, metals, gemstones..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={searchInputStyle}
          />
        </div>

        <div style={filterWrapperStyle}>
          <Filter size={20} style={filterIconStyle} />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={selectStyle}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div style={emptyStateStyle}>
          <p>Loading...</p>
        </div>
      ) : results.length === 0 ? (
        <div style={emptyStateStyle}>
          <SearchIcon size={64} color="#00ffff" style={{ marginBottom: '16px' }} />
          <h2 style={{ color: '#ffffff', marginBottom: '8px' }}>No results found</h2>
          <p>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div style={gridStyle}>
          {results.map((mineral) => (
            <Link
              key={mineral.id}
              to={`/mineral/${mineral.id}`}
              style={cardStyle}
              className="card"
            >
              <h3 style={mineralNameStyle}>{mineral.name}</h3>
              <span style={categoryBadgeStyle}>{mineral.category}</span>

              <div style={propertyStyle}>
                <span style={labelStyle}>Formula</span>
                <span style={valueStyle}>{mineral.chemical_composition}</span>
              </div>

              <div style={propertyStyle}>
                <span style={labelStyle}>Hardness</span>
                <span style={valueStyle}>{mineral.hardness} (Mohs: {mineral.mohs_hardness})</span>
              </div>

              <div style={propertyStyle}>
                <span style={labelStyle}>Density</span>
                <span style={valueStyle}>{mineral.density} g/cm³</span>
              </div>

              <div style={propertyStyle}>
                <span style={labelStyle}>Color</span>
                <span style={valueStyle}>{mineral.color}</span>
              </div>

              <div style={priceStyle}>
                ${mineral.market_value_min} - ${mineral.market_value_max} {mineral.currency}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}