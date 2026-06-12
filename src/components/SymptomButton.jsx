import styles from './SymptomButton.module.css'

export default function SymptomButton({ symptom, active, onClick }) {
  return (
    <button
      className={`${styles.btn} ${active ? styles.active : ''}`}
      onClick={onClick}
      aria-pressed={active}
    >
      <i className={`ti ${symptom.icon}`} aria-hidden="true" />
      {symptom.label}
    </button>
  )
}
