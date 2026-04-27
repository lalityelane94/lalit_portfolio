'use client'
import { useEffect, useRef } from 'react'

export default function StarCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')!
        let animId: number

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        const stars = Array.from({ length: 200 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.4 + 0.3,
            speed: Math.random() * 0.12 + 0.02,
            opacity: Math.random() * 0.65 + 0.2,
            twinkle: Math.random() * Math.PI * 2,
        }))

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            stars.forEach(s => {
                s.twinkle += 0.008
                const alpha = s.opacity * (0.65 + 0.35 * Math.sin(s.twinkle))
                ctx.beginPath()
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(200, 225, 255, ${alpha})`
                ctx.fill()
                s.y -= s.speed
                if (s.y < -5) {
                    s.y = canvas.height + 5
                    s.x = Math.random() * canvas.width
                }
            })
            animId = requestAnimationFrame(draw)
        }
        draw()

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0, left: 0,
                width: '100%', height: '100%',
                zIndex: 0,
                pointerEvents: 'none',
            }}
        />
    )
}