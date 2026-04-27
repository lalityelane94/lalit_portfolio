import styles from './Footer.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <span className={styles.logo}>LY</span>
            <p className={styles.text}>Designed & built by Lalit Yelane · 2025</p>
            <div className={styles.links}>
                <a href="mailto:lalityelane94@gmail.com">Email</a>
                <a href="https://linkedin.com/in/lalit-yelane" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
        </footer>
    )
}