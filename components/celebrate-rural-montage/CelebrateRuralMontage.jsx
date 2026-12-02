import React, { useEffect, useRef } from 'react'
import styles from './CelebrateRuralMontage.module.css'

const SPEED = 35           // pixels per second
const RESUME_DELAY = 1500  // ms after a finger lifts before the scrolling restarts

export default function CelebrateRuralMontage({ images }) {
  const boxRef = useRef(null)

  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    // People who ask their device for less motion get a normal scrollable window instead
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let last = 0
    let pos = box.scrollTop
    let dir = 1
    let paused = false
    let visible = true
    let timer = null

    const step = (now) => {
      // Cap the time step so the montage does not jump after the tab was in the background
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      if (!paused && visible) {
        const max = box.scrollHeight - box.clientHeight
        if (max > 0) {
          pos += dir * SPEED * dt
          if (pos >= max) { pos = max; dir = -1 }
          else if (pos <= 0) { pos = 0; dir = 1 }
          box.scrollTop = pos
        }
      }
      frame = requestAnimationFrame(step)
    }

    const pause = () => { clearTimeout(timer); paused = true }
    const resume = (delay) => {
      clearTimeout(timer)
      timer = setTimeout(() => { pos = box.scrollTop; paused = false }, delay)
    }
    const onEnter = () => pause()
    const onLeave = () => resume(0)
    const onTouchStart = () => pause()
    const onTouchEnd = () => resume(RESUME_DELAY)

    box.addEventListener('mouseenter', onEnter)
    box.addEventListener('mouseleave', onLeave)
    box.addEventListener('touchstart', onTouchStart, { passive: true })
    box.addEventListener('touchend', onTouchEnd)
    box.addEventListener('touchcancel', onTouchEnd)

    // Only animate while the montage is on screen (saves battery on phones)
    const observer = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting },
      { threshold: 0.05 }
    )
    observer.observe(box)

    frame = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      observer.disconnect()
      box.removeEventListener('mouseenter', onEnter)
      box.removeEventListener('mouseleave', onLeave)
      box.removeEventListener('touchstart', onTouchStart)
      box.removeEventListener('touchend', onTouchEnd)
      box.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [])

  return (
    <div className={`container py-2 py-lg-3 ${styles.wrapper}`}>
      <h1 className="px-3 display-4 fw-bold mb-5">Celebrate Rural Montage</h1>
      <div className={styles.window} ref={boxRef}>
        <div className={styles.grid}>
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Celebrating Rural Service story ${index + 1}`}
              className={styles.image}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
