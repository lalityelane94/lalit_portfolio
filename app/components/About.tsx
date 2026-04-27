'use client'
import { useEffect, useRef } from 'react'
import styles from './About.module.css'

export default function About() {
    const ref = useRef<HTMLElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) {
                el.classList.add(styles.visible)
                io.disconnect()
            }
        }, { threshold: 0.15 })
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <section id="about" className={styles.about} ref={ref}>
            <div className={styles.inner}>

                <div className={styles.left}>
                    <p className={styles.label}><span />Who I am</p>
                    <h2 className={styles.title}>Building for<br />tomorrow.</h2>
                    <p className={styles.body}>
                        I&apos;m an MCA student at MIT World Peace University, Pune —
                        previously completed my BCA from Kamla Nehru Mahavidyalaya, Nagpur.
                    </p>
                    <p className={styles.body}>
                        Passionate about combining AI with intuitive interfaces. My work spans
                        voice-enabled chatbots, browser-based music production, and real-time
                        collaboration — all built from scratch.
                    </p>
                    <p className={styles.body}>
                        Certified in AI &amp; Machine Learning (Coursera). Trained at Algozenith
                        Bootcamp on advanced DSA &amp; algorithms. I speak English, Hindi, and Marathi.
                    </p>
                    <div className={styles.badges}>
                        <span>🎓 MIT-WPU, Pune</span>
                        <span>📍 Nagpur &amp; Pune</span>
                        <span>🤝 Open to Internships</span>
                    </div>
                </div>

                <div className={styles.right}>
                    {[
                        { num: '2', label: 'Projects Shipped' },
                        { num: '3+', label: 'Years Coding' },
                        { num: '8+', label: 'Technologies' },
                        { num: '∞', label: 'Ideas Brewing' },
                    ].map(s => (
                        <div key={s.label} className={styles.statCard}>
                            <div className={styles.statNum}>{s.num}</div>
                            <div className={styles.statLabel}>{s.label}</div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}