import { useLanguage } from '../context/LanguageContext'
import '../styles/filters.css'

/** Controlled search input with a clear button. */
export default function SearchBar({ id, label, value, onChange, placeholder }) {
  const { t } = useLanguage()

  return (
    <div className="search">
      <label className="search__label" htmlFor={id}>
        {label}
      </label>
      <div className="search__box">
        <span className="search__icon" aria-hidden="true">
          🔍
        </span>
        <input
          id={id}
          type="search"
          className="search__input"
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button type="button" className="search__clear" aria-label={t('common.clear')} onClick={() => onChange('')}>
            <span aria-hidden="true">✕</span>
          </button>
        )}
      </div>
    </div>
  )
}
