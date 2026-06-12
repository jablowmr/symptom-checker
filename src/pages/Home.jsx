import { Link } from 'react-router-dom'
import styles from './Home.module.css'

const FEATURES = [
  { icon: 'ti-body-scan',    title: 'Body systems',         desc: 'See which systems (respiratory, digestive, nervous…) your symptoms relate to.' },
  { icon: 'ti-virus',        title: 'Possible conditions',  desc: 'Explore viruses and conditions commonly associated with your symptom pattern.' },
  { icon: 'ti-ambulance',    title: 'Urgent care signals',  desc: 'Get clear flags when symptoms suggest seeking immediate or same-day care.' },
  { icon: 'ti-history',      title: 'Session history',      desc: 'Review past checks to track how your symptoms change over time.' },
]

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroEyebrow}>
          <i className="ti ti-shield-heart" aria-hidden="true" />
          Educational — not diagnostic
        </div>
        <h1 className={styles.heroTitle}>
          Understand your<br />symptoms better
        </h1>
        <p className={styles.heroSub}>
          Enter your age, symptoms, and how long they've lasted. SymptomSense maps them to body systems, possible conditions, and tells you when to seek care — all framed as education, not a diagnosis.
        </p>
        <Link to="/check" className={styles.cta}>
          <i className="ti ti-search-heart" aria-hidden="true" />
          Start symptom check
        </Link>
      </div>

      <div className={styles.features}>
        {FEATURES.map(f => (
          <div key={f.title} className={styles.feature}>
            <div className={styles.featureIcon}>
              <i className={`ti ${f.icon}`} aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>{f.title}</h3>
            <p className={styles.featureDesc}>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className={styles.disclaimer}>
        <i className="ti ti-info-circle" aria-hidden="true" />
        <p>SymptomSense is an educational tool only. It does not replace the advice of a qualified healthcare professional. Always see a doctor for medical concerns.</p>
      </div>
    </div>
  )
}
