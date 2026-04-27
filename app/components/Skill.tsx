import styles from './Skill.module.css'

export default function Skills() {
    return (
        <section id="skills" className={styles.skills}>

            <p className={styles.label}><span />Toolbox</p>
            <h2 className={styles.title}>Skills.</h2>

            <div className={styles.grid}>

                <div className={styles.group}>
                    <div className={styles.groupLabel}>Frontend</div>
                    <div className={styles.pills}>
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>Next.js 15</span>
                        <span>TypeScript</span>
                        <span>React</span>
                    </div>
                </div>

                <div className={styles.group}>
                    <div className={styles.groupLabel}>Backend & AI</div>
                    <div className={styles.pills}>
                        <span>Python</span>
                        <span>Flask</span>
                        <span>Scikit-learn</span>
                        <span>TensorFlow.js</span>
                        <span>MySQL</span>
                    </div>
                </div>

                <div className={styles.group}>
                    <div className={styles.groupLabel}>Real-time & Audio</div>
                    <div className={styles.pills}>
                        <span>Socket.io</span>
                        <span>Tone.js</span>
                        <span>MongoDB</span>
                    </div>
                </div>

                <div className={styles.group}>
                    <div className={styles.groupLabel}>Data & Tools</div>
                    <div className={styles.pills}>
                        <span>Pandas</span>
                        <span>NumPy</span>
                        <span>Git</span>
                        <span>VS Code</span>
                        <span>Jupyter</span>
                    </div>
                </div>

            </div>

            <div className={styles.certRow}>
                <div className={styles.cert}>
                    <span>🏆</span>
                    <div>
                        <div className={styles.certName}>AI &amp; Machine Learning</div>
                        <div className={styles.certOrg}>Coursera · Online Certification</div>
                    </div>
                </div>
                <div className={styles.cert}>
                    <span>⚡</span>
                    <div>
                        <div className={styles.certName}>Algozenith Bootcamp</div>
                        <div className={styles.certOrg}>DSA &amp; Interview Prep · Pune</div>
                    </div>
                </div>
            </div>

        </section>
    )
}