import { Outlet, NavLink, Link } from 'react-router-dom'
import styles from './Layout.module.css'

export default function Layout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo}>
            <i className="ti ti-stethoscope" aria-hidden="true" />
            <span>SymptomSense</span>
          </Link>
          <nav className={styles.nav}>
            <NavLink to="/check" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
              <i className="ti ti-search-heart" aria-hidden="true" /> Check symptoms
            </NavLink>
            <NavLink to="/history" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
              <i className="ti ti-history" aria-hidden="true" /> History
            </NavLink>
          </nav>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>SymptomSense is for educational purposes only — not a substitute for professional medical advice.</p>
      </footer>
    </div>
  )
}
