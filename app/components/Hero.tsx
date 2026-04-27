import styles from './Hero.module.css'

export default function Hero() {
    return (
        <section id="hero" className={styles.hero}>
            <div className={styles.content}>

                <div className={styles.eyebrow}>
                    <span className={styles.line} />
                    MCA Student · Developer
                </div>

                <h1 className={styles.name}>
                    <span>Lalit</span>
                    <span>Yelane.</span>
                </h1>

                <p className={styles.role}>Frontend & Software Developer</p>

                <p className={styles.desc}>
                    I build at the intersection of AI and the web.
                    Full-stack projects, real-time systems, machine learning —
                    crafted from scratch and shipped to production.
                </p>

                <div className={styles.cta}>
                    <a href="#projects" className={styles.btnPrimary}>View Projects</a>
                    <a href="#contact" className={styles.btnSecondary}>Get In Touch</a>
                </div>

            </div>

            <div className={styles.visual}>
                <div className={`${styles.ring} ${styles.ring1}`}>
                    <div className={`${styles.dot} ${styles.dotBlue}`} />
                </div>
                <div className={`${styles.ring} ${styles.ring2}`}>
                    <div className={`${styles.dot} ${styles.dotPurple}`} />
                </div>
                <div className={`${styles.ring} ${styles.ring3}`}>
                    <div className={`${styles.dot} ${styles.dotPink}`} />
                </div>
                <div className={styles.avatar}>L</div>
            </div>

        </section>
    )
}