'use client'

import { useEffect, useState } from 'react'
import styles from './VideoBackground.module.css'

export default function VideoBackground() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return <div className={styles.videoFallback} />
    }

    return (
        <div className={styles.videoContainer}>
            <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className={styles.videoBackground}
            >
                <source
                    src="https://assets.mixkit.co/videos/preview/mixkit-tunnel-of-futuristic-blue-lights-42205-large.mp4"
                    type="video/mp4"
                />
                Your browser does not support the video tag.
            </video>
            <div className={styles.videoOverlay} />
        </div>
    )
}
