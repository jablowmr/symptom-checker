import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SYSTEMS } from '../data/symptoms'
import styles from './History.module.css'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

const AGE_LABEL = { child: 'Child (0–12)', teen: 'Teen (13–17)', adult: 'Adult (18–64)', senior: 'Senior (65+)' }
const DUR_LABEL = { acute: '< 24 hours', short: '1–3 days', week: '4–7 days', extended: '1–4 weeks', chronic: '1+ month' }

export default function History() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('symptom-history') || '[]')
    setHistory(saved)
  }, [])

  function clearHistory() {
    if (confirm('Clear all saved sessions?')) {
      localStorage.removeItem('symptom-history')
      setHistory([])
    }
  }

  if (history.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}><i className="ti ti-history" aria-hidden="true" /></div>
        <h2>No sessions yet</h2>
        <p>After you run a symptom check, it'll appear here so you can review it later.</p>
        <Link to="/check" className={styles.emptyLink}>
          <i className="ti ti-search-heart" aria-hidden="true" /> Start a check
        </Link>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Session history</h1>
        <button className={styles.clearBtn} onClick={clearHistory}>
          <i className="ti ti-trash" aria-hidden="true" /> Clear all
        </button>
      </div>
      <p className={styles.sub}>Your last {history.length} check{history.length !== 1 ? 's' : ''} — stored locally in your browser.</p>

      <div className={styles.list}>
        {history.map((session, i) => {
          const topSystems = session.results.systems.slice(0, 3)
          const hasUrgent  = session.results.urgent.length > 0
          return (
            <div key={i} className={styles.session}>
              <div className={styles.sessionTop}>
                <div className={styles.sessionMeta}>
                  <span className={styles.sessionDate}>{formatDate(session.date)}</span>
                  <span className={styles.pill}>{AGE_LABEL[session.age]}</span>
                  <span className={styles.pill}>{DUR_LABEL[session.duration]}</span>
                  {hasUrgent && <span className={`${styles.pill} ${styles.pillUrgent}`}><i className="ti ti-alert-triangle" aria-hidden="true" /> Urgent flags</span>}
                </div>
                <span className={styles.symptomCount}>{session.selected.length} symptom{session.selected.length !== 1 ? 's' : ''}</span>
              </div>

              {topSystems.length > 0 && (
                <div className={styles.systems}>
                  {topSystems.map(s => {
                    const sys = SYSTEMS[s.key]
                    return (
                      <span key={s.key} className={styles.systemTag} style={{ background: sys.bg, borderColor: sys.border, color: sys.text }}>
                        <i className={`ti ${sys.icon}`} aria-hidden="true" />
                        {sys.label}
                      </span>
                    )
                  })}
                </div>
              )}

              {session.results.conditions.length > 0 && (
                <p className={styles.conditionsList}>
                  <i className="ti ti-virus" aria-hidden="true" />
                  {session.results.conditions.slice(0, 3).map(c => c.name).join(' · ')}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
