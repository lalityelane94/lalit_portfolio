import styles from './Projects.module.css'

export default function Projects() {
    return (
        <section id="projects" className={styles.projects}>

            <p className={styles.label}><span />What I&apos;ve built</p>
            <h2 className={styles.title}>Projects.</h2>

            <div className={styles.grid}>

                <div className={styles.card}>
                    <div className={styles.cardTop}>
                        <span className={styles.icon}>🧠</span>
                        <span className={styles.badge}>Featured</span>
                    </div>
                    <h3 className={styles.cardTitle}>AI Disease Prediction System</h3>
                    <p className={styles.cardDesc}>
                        An AI-powered web app predicting diseases from user symptoms.
                        Features a voice-enabled chatbot, PDF report generation,
                        and specialist doctor recommendations.
                    </p>
                    <div className={styles.tags}>
                        <span className={styles.tag}>Python</span>
                        <span className={styles.tag}>Flask</span>
                        <span className={styles.tag}>Scikit-learn</span>
                        <span className={`${styles.tag} ${styles.purple}`}>AI/ML</span>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardTop}>
                        <span className={styles.icon}>🎵</span>
                        <span className={styles.badge}>Featured</span>
                    </div>
                    <h3 className={styles.cardTitle}>SoundScape — Collaborative DAW</h3>
                    <p className={styles.cardDesc}>
                        A full-stack browser DAW with 8-track beat sequencing, per-track
                        synthesis via Tone.js, AI melody generation using Google Magenta,
                        and real-time multi-user collaboration via Socket.io.
                    </p>
                    <div className={styles.tags}>
                        <span className={styles.tag}>Next.js 15</span>
                        <span className={styles.tag}>TypeScript</span>
                        <span className={`${styles.tag} ${styles.purple}`}>Socket.io</span>
                        <span className={`${styles.tag} ${styles.purple}`}>TensorFlow.js</span>
                    </div>

                    <a
                        href="https://sound-scape-five.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                    >
                        Live Demo →
                    </a>
                </div>

            </div>
        </section >
    )
}