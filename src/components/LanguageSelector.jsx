import { Globe } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { languages } from '../i18n/translations'

export default function LanguageSelector() {
  const { language, changeLanguage } = useLanguage()

  const selectorStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  }

  const selectStyle = {
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(0, 255, 255, 0.3)',
    borderRadius: '8px',
    color: '#00ffff',
    padding: '8px 12px',
    cursor: 'pointer',
    fontSize: '14px',
    outline: 'none'
  }

  return (
    <div style={selectorStyle}>
      <Globe size={18} color="#00ffff" />
      <select
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        style={selectStyle}
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code} style={{ background: '#0d1117' }}>
            {lang.flag} {lang.name}
          </option>
        ))}
      </select>
    </div>
  )
}