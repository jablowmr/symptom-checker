import styles from './UrgentSection.module.css'

const LEVEL = {
  emergency: { label: 'Go to ER / call 911', cls: 'emergency' },
  urgent:    { label: 'See a doctor today',  cls: 'urgent' },
  watchful:  { label: 'Monitor closely',     cls: 'watchful' },
}

export default function UrgentSection({ urgent, ageAlerts }) {
  const hasEmergency = urgent.some(r => r.level === 'emergency')
  const hasAny = urgent.length > 0 || ageAlerts.length > 0

  if (!hasAny) {
    return (
      <div className={`${styles.banner} ${styles.clear}`}>
        <i className="ti ti-circle-check" aria-hidden="true" />
        <div>
          <p className={styles.bannerTitle}>No immediate red flags detected</p>
          <p className={styles.bannerSub}>No emergency warning signs matched your symptoms. Still consult a doctor if symptoms worsen or persist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.section} ${hasEmergency ? styles.sectionEmergency : styles.sectionUrgent}`}>
      <div className={styles.sectionHeader}>
        <i className={`ti ${hasEmergency ? 'ti-ambulance' : 'ti-alert-triangle'}`} aria-hidden="true" />
        <span>When to seek urgent care</span>
      </div>
      <div className={styles.list}>
        {urgent.map((r, i) => {
          const lc = LEVEL[r.level]
          return (
            <div key={i} className={`${styles.rule} ${styles[lc.cls]}`}>
              <div className={styles.ruleHeader}>
                <i className={`ti ${r.icon}`} aria-hidden="true" />
                <span className={styles.ruleLabel}>{r.label}</span>
                <span className={`${styles.ruleBadge} ${styles[`badge_${lc.cls}`]}`}>{lc.label}</span>
              </div>
              <p className={styles.ruleDetail}>{r.detail}</p>
            </div>
          )
        })}
        {ageAlerts.map((a, i) => (
          <div key={`age-${i}`} className={`${styles.rule} ${styles.watchful}`}>
            <div className={styles.ruleHeader}>
              <i className={`ti ${a.icon}`} aria-hidden="true" />
              <p className={styles.ruleDetail} style={{ margin: 0 }}>{a.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
