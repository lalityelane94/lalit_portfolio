'use client'
import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('sending')
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })
            if (res.ok) {
                setStatus('success')
                setForm({ name: '', email: '', message: '' })
            } else {
                setStatus('error')
            }
        } catch {
            setStatus('error')
        }
    }

    return (
        <section id="contact" className={styles.contact}>

            <div className={styles.left}>
                <p className={styles.label}><span />Say hello</p>
                <h2 className={styles.title}>Let&apos;s build<br />something great.</h2>
                <p className={styles.desc}>
                    Open to internship opportunities in software or
                    frontend development. Based in Nagpur &amp; Pune —
                    happy to work remotely too.
                </p>
                <div className={styles.contactLinks}>
                    <a href="mailto:lalityelane94@gmail.com">✉ lalityelane94@gmail.com</a>
                    <a href="www.linkedin.com/in/lalit-yelane-a24b62379" target="_blank" rel="noopener noreferrer">in LinkedIn</a>
                    <a href="tel:+919307095983">📞 +91 9307095983</a>
                </div>
            </div>

            <div className={styles.right}>
                <form className={styles.form} onSubmit={handleSubmit}>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label htmlFor="name">Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Your name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className={styles.field}>
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="your@email.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows={5}
                            placeholder="Tell me about the opportunity..."
                            value={form.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className={styles.submit} disabled={status === 'sending'}>
                        {status === 'sending' ? 'Sending...' : 'Send Message →'}
                    </button>

                    {status === 'success' && (
                        <p className={styles.success}>✓ Message sent! I&apos;ll get back to you soon.</p>
                    )}
                    {status === 'error' && (
                        <p className={styles.error}>Something went wrong. Email me directly!</p>
                    )}

                </form>
            </div>

        </section>
    )
}