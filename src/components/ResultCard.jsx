import styles from './ResultCard.module.css'

export default function ResultCard({ icon, label, desc, note, badge, barPct, color, bg, border, textColor }) {
  return (
    <div
      className={styles.card}
      style={{ background: bg, borderColor: border }}
    >
      <div className={styles.header}>
        <i className={`ti ${icon}`} style={{ color }} aria-hidden="true" />
        <span className={styles.label} style={{ color: textColor }}>{label}</span>
        {badge && (
          <span className={styles.badge} style={{ color: textColor, borderColor: border }}>
            {badge}
          </span>
        )}
      </div>
      {barPct !== undefined && (
        <div className={styles.barTrack}>
          <div className={styles.barFill} style={{ width: `${barPct}%`, background: color }} />
        </div>
      )}
      <p className={styles.desc} style={{ color: textColor }}>{desc || note}</p>
    </div>
  )
}
