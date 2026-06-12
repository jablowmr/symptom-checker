import { useState } from 'react'
import SymptomButton from '../components/SymptomButton'
import ResultCard from '../components/ResultCard'
import UrgentSection from '../components/UrgentSection'
import { SYMPTOMS, AGE_NOTES, DURATION_NOTES, runSymptomCheck } from '../data/symptoms'
import styles from './Checker.module.css'

const AGE_OPTIONS = [
  { value: 'child',  label: 'Child (0–12)' },
  { value: 'teen',   label: 'Teen (13–17)' },
  { value: 'adult',  label: 'Adult (18–64)' },
  { value: 'senior', label: 'Senior (65+)' },
]

const DURATION_OPTIONS = [
  { value: 'acute',    label: 'Less than 24 hours' },
  { value: 'short',    label: '1–3 days' },
  { value: 'week',     label: '4–7 days' },
  { value: 'extended', label: '1–4 weeks' },
  { value: 'chronic',  label: 'More than 1 month' },
]

export default function Checker() {
  const [age, setAge] = useState('')
  const [duration, setDuration] = useState('')
  const [selected, setSelected] = useState([])
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')

  function toggleSymptom(id) {
    setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])
  }

  function handleCheck() {
    if (!age || !duration || selected.length === 0) {
      setError('Please select an age range, duration, and at least one symptom.')
      return
    }
    setError('')
    const r = runSymptomCheck({ age, duration, selected })
    setResults({ ...r, age, duration })

    // Save to localStorage history
    const session = { age, duration, selected, results: r, date: new Date().toISOString() }
    const existing = JSON.parse(localStorage.getItem('symptom-history') || '[]')
    localStorage.setItem('symptom-history', JSON.stringify([session, ...existing].slice(0, 20)))

    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  function reset() {
    setAge('')
    setDuration('')
    setSelected([])
    setResults(null)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const maxSys  = results?.systems?.[0]?.count  || 1
  const maxCond = results?.conditions?.[0]?.score || 1

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1 className={styles.title}>Symptom checker</h1>
        <p className={styles.sub}>Select your age range, how long you've had symptoms, and which symptoms apply. We'll map them to body systems, possible conditions, and urgent care signals.</p>
      </div>

      <div className={styles.disclaimer}>
        <i className="ti ti-info-circle" aria-hidden="true" />
        Educational only — not a medical diagnosis. Always consult a healthcare professional.
      </div>

      <section className={styles.card}>
        <div className={styles.selects}>
          <div className={styles.field}>
            <label htmlFor="age" className={styles.label}>Age range</label>
            <select id="age" value={age} onChange={e => setAge(e.target.value)}>
              <option value="">Select age range…</option>
              {AGE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="duration" className={styles.label}>Duration</label>
            <select id="duration" value={duration} onChange={e => setDuration(e.target.value)}>
              <option value="">Select duration…</option>
              {DURATION_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className={styles.symptomSection}>
          <p className={styles.label}>Symptoms <span className={styles.labelNote}>(select all that apply)</span></p>
          <div className={styles.symptomGrid}>
            {SYMPTOMS.map(s => (
              <SymptomButton
                key={s.id}
                symptom={s}
                active={selected.includes(s.id)}
                onClick={() => toggleSymptom(s.id)}
              />
            ))}
          </div>
          {selected.length > 0 && (
            <p className={styles.selectedCount}>{selected.length} symptom{selected.length !== 1 ? 's' : ''} selected</p>
          )}
        </div>

        {error && <p className={styles.error}><i className="ti ti-alert-circle" aria-hidden="true" /> {error}</p>}

        <button className={styles.submitBtn} onClick={handleCheck}>
          <i className="ti ti-search-heart" aria-hidden="true" />
          Explore body systems
        </button>
      </section>

      {results && (
        <div id="results-section" className={styles.results}>

          <UrgentSection urgent={results.urgent} ageAlerts={results.ageAlerts} />

          <div className={styles.resultsBlock}>
            <h2 className={styles.resultsTitle}>Possible systems involved</h2>
            <p className={styles.resultsSub}>Sorted by how many of your symptoms relate to each system</p>
            {results.systems.length === 0
              ? <p className={styles.empty}>No system associations found. Try selecting more symptoms.</p>
              : <div className={styles.cardList}>
                  {results.systems.map(s => (
                    <ResultCard
                      key={s.key}
                      icon={s.icon}
                      label={s.label}
                      desc={s.desc}
                      badge={`${s.count} symptom${s.count !== 1 ? 's' : ''}`}
                      barPct={Math.round((s.count / maxSys) * 100)}
                      color={s.color}
                      bg={s.bg}
                      border={s.border}
                      textColor={s.text}
                    />
                  ))}
                </div>
            }
          </div>

          <div className={styles.resultsBlock}>
            <h2 className={styles.resultsTitle}>
              Possible viruses &amp; conditions
              <span className={styles.eduBadge}>educational only</span>
            </h2>
            <p className={styles.resultsSub}>Conditions sometimes associated with your symptom pattern — not a diagnosis</p>
            {results.conditions.length === 0
              ? <p className={styles.empty}>No strong condition matches for this combination. Try adjusting your inputs.</p>
              : <div className={styles.cardList}>
                  {results.conditions.map((c, i) => (
                    <ResultCard
                      key={i}
                      icon={c.icon}
                      label={c.name}
                      note={c.note}
                      badge={c.type}
                      barPct={Math.round((c.score / maxCond) * 100)}
                      color={c.color}
                      bg={c.bg}
                      border={c.border}
                      textColor={c.text}
                    />
                  ))}
                </div>
            }
          </div>

          <div className={styles.contextGrid}>
            <div className={styles.contextCard}>
              <p className={styles.contextLabel}><i className="ti ti-user" aria-hidden="true" /> Age context</p>
              <p className={styles.contextText}>{AGE_NOTES[results.age]}</p>
            </div>
            <div className={styles.contextCard}>
              <p className={styles.contextLabel}><i className="ti ti-clock" aria-hidden="true" /> Duration context</p>
              <p className={styles.contextText}>{DURATION_NOTES[results.duration]}</p>
            </div>
          </div>

          <div className={styles.bottomDisclaimer}>
            <i className="ti ti-stethoscope" aria-hidden="true" />
            <p>This is educational only. If symptoms are severe, worsening, or you're unsure — please see a doctor or healthcare provider.</p>
          </div>

          <button className={styles.resetBtn} onClick={reset}>
            <i className="ti ti-refresh" aria-hidden="true" /> Start a new check
          </button>
        </div>
      )}
    </div>
  )
}
