import React, { useEffect, useRef } from 'react'

const SPEED = 35           // pixels per second
const RESUME_DELAY = 1500  // ms after a finger lifts before the scrolling restarts (phones only)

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

    // Phones only: pause while a finger is touching the montage, restart shortly after it lifts
    const onTouchStart = () => { clearTimeout(timer); paused = true }
    const onTouchEnd = () => {
      clearTimeout(timer)
      timer = setTimeout(() => { pos = box.scrollTop; paused = false }, RESUME_DELAY)
    }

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
      box.removeEventListener('touchstart', onTouchStart)
      box.removeEventListener('touchend', onTouchEnd)
      box.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [])

  return (
    <div className="container py-2 py-lg-3 crm-wrapper">
      <h1 className="px-3 display-4 fw-bold mb-5">Celebrate Rural Montage</h1>
      <div className="crm-window" ref={boxRef}>
        <div className="crm-grid">
          {images.map((image, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={image}
              src={image}
              alt={`Celebrating Rural Service story ${index + 1}`}
              className="crm-image"
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        .crm-wrapper {
          margin-bottom: 40px;
        }

        /* The scrolling window. Taller than before, so whole posters are visible. */
        .crm-window {
          height: clamp(520px, 80vh, 860px);
          overflow-x: hidden;
          overflow-y: hidden;
          border-radius: 12px;
        }

        /* Pure CSS columns replace the Masonry script. Change the numbers below to change the column count. */
        .crm-grid {
          column-count: 1;
          column-gap: 10px;
        }

        .crm-image {
          display: block;
          width: 100%;
          height: auto;
          margin: 0 0 10px;
          border-radius: 8px;
          break-inside: avoid;
        }

        @media (min-width: 480px) {
          .crm-grid { column-count: 2; }
        }

        @media (min-width: 768px) {
          .crm-grid { column-count: 3; }
        }

        @media (min-width: 992px) {
          .crm-grid { column-count: 4; }
        }

        @media (min-width: 1200px) {
          .crm-grid { column-count: 5; }
        }

        /* Phones: a window that fits the screen */
        @media (max-width: 767.98px) {
          .crm-window { height: 75vh; }
        }

        /* If a visitor asked for reduced motion, nothing moves and they scroll the window themselves */
        @media (prefers-reduced-motion: reduce) {
          .crm-window { overflow-y: auto; }
        }
      `}</style>
    </div>
  )
}
