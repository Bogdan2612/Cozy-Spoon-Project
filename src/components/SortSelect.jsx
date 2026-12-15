import { useLanguage } from '../context/LanguageContext'
import { SORT_OPTIONS } from '../utils/recipes'
import '../styles/filters.css'

export default function SortSelect({ id, value, onChange }) {
  const { t } = useLanguage()

  return (
    <div className="sort">
      <label htmlFor={id}>{t('recipes.sortLabel')}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {t(`recipes.sort.${option}`)}
          </option>
        ))}
      </select>
    </div>
  )
}
