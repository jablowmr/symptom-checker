import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.code}>404</div>
      <h1>Page not found</h1>
      <p>That page doesn't exist. Let's get you back on track.</p>
      <Link to="/" className={styles.link}>
        <i className="ti ti-home" aria-hidden="true" /> Back to home
      </Link>
    </div>
  )
}
