import { useLanguage } from '../context/LanguageContext'
import '../styles/forms.css'

/**
 * Label + control + hint + error message for a controlled form field.
 * `as` is "input" (default), "textarea" or "select"; other props go to the control.
 * The error and hint are linked to the control with aria-describedby.
 */
export default function FormField({ id, label, error, hint, required = false, as: Control = 'input', children, ...controlProps }) {
  const { t } = useLanguage()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={`field${error ? ' field--invalid' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && <span className="field__required"> ({t('form.required')})</span>}
      </label>
      <Control
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        aria-required={required || undefined}
        {...controlProps}
      >
        {children}
      </Control>
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}
