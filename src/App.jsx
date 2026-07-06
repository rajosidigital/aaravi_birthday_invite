import { useEffect, useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import aaraviPhoto from './assets/aaravi.png'
import birthdayMusic from './assets/nastelbom-happy-birthday-495860.mp3'
import './App.css'

const MAPS_URL =
  'https://www.google.com/maps/place/data=!3m1!4b1!4m5!3m4!1s0x3bcb91eda5bc8bbd:0x364a9224bf102e5f!8m2!3d17.494!4d78.391'

const PAGE_BALLOONS = [
  { left: '3%', size: 42, color: '#FF6B9D', delay: 0, duration: 12 },
  { left: '12%', size: 30, color: '#FFD700', delay: 2, duration: 14 },
  { left: '22%', size: 48, color: '#FF4D8D', delay: 1, duration: 11 },
  { left: '38%', size: 34, color: '#FFB6C8', delay: 4, duration: 13 },
  { left: '52%', size: 40, color: '#E8B923', delay: 0.5, duration: 12 },
  { left: '68%', size: 28, color: '#FF85A8', delay: 3, duration: 15 },
  { left: '80%', size: 44, color: '#FFC0CB', delay: 5, duration: 11 },
  { left: '90%', size: 32, color: '#D4AF37', delay: 2.5, duration: 14 },
]

const CARD_BALLOONS = [
  { left: '2%', bottom: '8%', size: 22, color: '#FF6B9D', delay: 0, duration: 8 },
  { left: '88%', bottom: '15%', size: 18, color: '#FFD700', delay: 1.5, duration: 9 },
  { left: '6%', bottom: '55%', size: 16, color: '#FF85A8', delay: 3, duration: 10 },
  { left: '92%', bottom: '45%', size: 20, color: '#E8B923', delay: 0.8, duration: 8 },
  { left: '78%', bottom: '72%', size: 14, color: '#FF4D8D', delay: 2, duration: 11 },
  { left: '10%', bottom: '78%', size: 17, color: '#FFC0CB', delay: 4, duration: 9 },
]

const PAGE_BOKEH = [
  { top: '8%', left: '15%', size: 120, delay: 0 },
  { top: '65%', left: '5%', size: 90, delay: 2 },
  { top: '25%', left: '85%', size: 110, delay: 1 },
  { top: '80%', left: '75%', size: 100, delay: 3 },
  { top: '45%', left: '50%', size: 70, delay: 1.5 },
  { top: '12%', left: '60%', size: 80, delay: 2.5 },
]

const CONFETTI = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 17 + 7) % 100}%`,
  delay: (i * 0.35) % 8,
  duration: 6 + (i % 5),
  size: 6 + (i % 4) * 2,
  color: ['#FFD700', '#FF6B9D', '#FFF8DC', '#D4AF37', '#FF85A8', '#FFE566'][i % 6],
  rotate: (i * 47) % 360,
}))

const CARD_STARS = [
  { top: '5%', left: '6%', size: 15, delay: 0, duration: 9, icon: '✦' },
  { top: '3%', left: '78%', size: 18, delay: 0.4, duration: 11, icon: '★' },
  { top: '14%', left: '92%', size: 13, delay: 0.8, duration: 8, icon: '✦' },
  { top: '28%', left: '2%', size: 16, delay: 1.2, duration: 10, icon: '★' },
  { top: '42%', left: '95%', size: 14, delay: 0.2, duration: 12, icon: '✦' },
  { top: '58%', left: '4%', size: 17, delay: 1.6, duration: 9, icon: '★' },
  { top: '70%', left: '88%', size: 15, delay: 0.6, duration: 11, icon: '✦' },
  { top: '84%', left: '10%', size: 13, delay: 1, duration: 10, icon: '★' },
  { top: '92%', left: '75%', size: 16, delay: 1.4, duration: 8, icon: '✦' },
  { top: '22%', left: '45%', size: 11, delay: 2, duration: 13, icon: '★' },
  { top: '50%', left: '50%', size: 10, delay: 2.5, duration: 14, icon: '✦' },
  { top: '36%', left: '88%', size: 12, delay: 0.3, duration: 9, icon: '★' },
  { top: '65%', left: '50%', size: 11, delay: 1.8, duration: 12, icon: '✦' },
  { top: '8%', left: '42%', size: 12, delay: 0.9, duration: 10, icon: '★' },
  { top: '78%', left: '42%', size: 13, delay: 2.2, duration: 11, icon: '✦' },
]

function PageBokeh() {
  return (
    <div className="page-bokeh" aria-hidden="true">
      {PAGE_BOKEH.map((b, i) => (
        <span
          key={i}
          className="bokeh-orb"
          style={{
            top: b.top,
            left: b.left,
            width: b.size,
            height: b.size,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function ConfettiRain() {
  return (
    <div className="confetti-layer" aria-hidden="true">
      {CONFETTI.map((c, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: c.left,
            width: c.size,
            height: c.size * 0.6,
            background: c.color,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
            transform: `rotate(${c.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}

function CrownDeco() {
  return (
    <svg className="crown-deco" viewBox="0 0 120 60" fill="none" aria-hidden="true">
      <path
        d="M10 48 L20 18 L35 32 L60 8 L85 32 L100 18 L110 48 Z"
        fill="url(#crownGrad)"
        stroke="#B8860B"
        strokeWidth="1.2"
      />
      <circle cx="20" cy="18" r="4" fill="#FFD700" />
      <circle cx="60" cy="8" r="5" fill="#FF6B9D" />
      <circle cx="100" cy="18" r="4" fill="#FFD700" />
      <circle cx="35" cy="32" r="3" fill="#FFE566" />
      <circle cx="85" cy="32" r="3" fill="#FFE566" />
      <rect x="8" y="46" width="104" height="8" rx="2" fill="url(#crownBand)" />
      <defs>
        <linearGradient id="crownGrad" x1="60" y1="8" x2="60" y2="48">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="50%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
        <linearGradient id="crownBand" x1="10" y1="50" x2="110" y2="50">
          <stop offset="0%" stopColor="#B8860B" />
          <stop offset="50%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function SpiroDeco({ className = 'spiro-deco' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="45" stroke="#D4AF37" strokeWidth="0.6" />
      <circle cx="50" cy="50" r="35" stroke="#D4AF37" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="25" stroke="#D4AF37" strokeWidth="0.4" />
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x1 = 50 + 45 * Math.cos(angle)
        const y1 = 50 + 45 * Math.sin(angle)
        const x2 = 50 + 20 * Math.cos(angle)
        const y2 = 50 + 20 * Math.sin(angle)
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth="0.4" />
      })}
    </svg>
  )
}

function PageBalloons() {
  return (
    <>
      {PAGE_BALLOONS.map((b, i) => (
        <div
          key={i}
          className="balloon page-balloon"
          style={{
            left: b.left,
            width: b.size,
            height: b.size * 1.15,
            background: `radial-gradient(circle at 35% 28%, #fff8 0%, ${b.color} 55%, ${b.color}cc 100%)`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <div className="balloon-knot" />
        </div>
      ))}
    </>
  )
}

function CardDecorations() {
  return (
    <div className="card-decorations" aria-hidden="true">
      {CARD_STARS.map((s, i) => (
        <span
          key={`star-${i}`}
          className="card-star"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${s.delay}s, ${s.delay}s`,
            animationDuration: `2.5s, ${s.duration}s`,
          }}
        >
          {s.icon}
        </span>
      ))}
      {CARD_BALLOONS.map((b, i) => (
        <div
          key={`cb-${i}`}
          className="card-balloon"
          style={{
            left: b.left,
            bottom: b.bottom,
            width: b.size,
            height: b.size * 1.12,
            background: `radial-gradient(circle at 35% 28%, #fff9 0%, ${b.color} 60%, ${b.color}aa 100%)`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <div className="balloon-knot" />
        </div>
      ))}
      <div className="card-shimmer" />
    </div>
  )
}

const musicAudio = new Audio(birthdayMusic)
musicAudio.loop = true
musicAudio.volume = 0.35
musicAudio.preload = 'auto'

function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const userStoppedRef = useRef(false)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true

    const syncPlaying = () => {
      if (mountedRef.current) {
        setPlaying(!musicAudio.paused)
      }
    }

    const tryAutoplay = async () => {
      if (userStoppedRef.current) return
      try {
        await musicAudio.play()
        if (!mountedRef.current || userStoppedRef.current) {
          musicAudio.pause()
          return
        }
        setPlaying(true)
      } catch {
        if (mountedRef.current) setPlaying(false)
      }
    }

    musicAudio.addEventListener('play', syncPlaying)
    musicAudio.addEventListener('pause', syncPlaying)

    if (musicAudio.paused) {
      tryAutoplay()
    } else {
      setPlaying(true)
    }

    return () => {
      mountedRef.current = false
      musicAudio.removeEventListener('play', syncPlaying)
      musicAudio.removeEventListener('pause', syncPlaying)
    }
  }, [])

  const stopMusic = () => {
    userStoppedRef.current = true
    musicAudio.pause()
    setPlaying(false)
  }

  const resumeMusic = async () => {
    userStoppedRef.current = false
    try {
      await musicAudio.play()
      if (userStoppedRef.current) {
        musicAudio.pause()
        return
      }
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }

  const toggle = () => {
    if (playing) stopMusic()
    else resumeMusic()
  }

  if (!playing) {
    return (
      <button type="button" className="music-btn" onClick={resumeMusic} aria-label="Play music">
        <span className="music-btn-icon">🎵</span>
        <span className="music-btn-text">Play Music</span>
      </button>
    )
  }

  return (
    <button type="button" className="music-btn music-btn--on" onClick={toggle} aria-label="Stop music">
      <span className="music-btn-icon music-btn-icon--pulse">🔊</span>
      <span className="music-btn-text">Stop Music</span>
    </button>
  )
}

function App() {
  return (
    <div className="invite-page">
      <PageBokeh />
      <ConfettiRain />
      <PageBalloons />
      <MusicToggle />

      <article className="invite-card">
        <div className="card-velvet" aria-hidden="true" />
        <div className="card-inner-frame" aria-hidden="true" />
        <CardDecorations />
        <div className="corner-tl" />
        <div className="corner-tr" />
        <div className="corner-bl" />
        <div className="corner-br" />
        <SpiroDeco />
        <SpiroDeco className="spiro-deco spiro-deco-left" />
        <div className="bottom-flourish bottom-flourish-left" />
        <div className="bottom-flourish bottom-flourish-right" />

        <div className="royal-ribbon fade-in fade-in-1">
          <span className="ribbon-tail ribbon-tail-left" />
          <span className="ribbon-body">1st Birthday Celebration</span>
          <span className="ribbon-tail ribbon-tail-right" />
        </div>

        <section className="hero-section fade-in fade-in-1">
          <CrownDeco />
          <p className="blessing-text">✦ WITH DIVINE BLESSINGS ✦</p>
          <p className="script-line elegant-script">Our little princess turns</p>
          <div className="one-row">
            <span className="gold-line" />
            <h1 className="gold-text display-one shimmer-one bounce-one">One</h1>
            <span className="gold-line" />
          </div>
        </section>

        <section className="photo-section fade-in fade-in-2">
          <div className="photo-ring">
            <div className="photo-inner">
              <img src={aaraviPhoto} alt="Aaravi Reddy" />
            </div>
            <span className="sparkle sparkle-1">✦</span>
            <span className="sparkle sparkle-2">★</span>
            <span className="sparkle sparkle-3">✦</span>
            <span className="sparkle sparkle-4">★</span>
          </div>
        </section>

        <section className="name-section fade-in fade-in-3">
          <p className="script-line script-small elegant-script">Baby</p>
          <h2 className="gold-text display-name glow-name royal-name">AARAVI</h2>
          <p className="surname">REDDY</p>
          <p className="name-subtitle">✦ Princess of our hearts ✦</p>
        </section>

        <div className="ornament-divider fade-in fade-in-3">
          <span className="line" />
          <span className="flourish">❧</span>
          <span className="line" />
        </div>

        <section className="datetime-grid fade-in fade-in-4">
          <div className="datetime-col">
            <p className="field-label">Date</p>
            <p className="field-value">09 . 07 . 2026</p>
            <p className="field-sub">Thursday</p>
          </div>
          <div className="datetime-divider" />
          <div className="datetime-col">
            <p className="field-label">Time</p>
            <p className="field-value">7:00 PM</p>
            <p className="field-sub">onwards</p>
          </div>
        </section>

        <section className="venue-box fade-in fade-in-4">
          <p className="field-label">Venue</p>
          <p className="venue-name">Tabla Restaurant &amp; Banquet</p>
          <p className="venue-address">
            2nd Floor, TSHB Commercial Complex
            <br />
            Near Shiva Parvati Theatre, Opp. Metro Pillar 730
            <br />
            KPHB Colony, Kukatpally, Hyderabad
          </p>
        </section>

        <section className="host-box fade-in fade-in-5">
          <p className="host-label">✦ Lovingly Hosted By ✦</p>
          <p className="host-name">Garlapally Srikanth Reddy</p>
          <p className="host-amp gold-text">&amp;</p>
          <p className="host-name">Sirisha Reddy</p>
          <p className="host-tagline">proud parents of the little princess</p>
        </section>

        <section className="qr-wrap fade-in fade-in-5">
          <div className="qr-box">
            <QRCodeSVG
              value={MAPS_URL}
              size={120}
              level="M"
              fgColor="#3D0A0A"
              bgColor="#FFF8F0"
            />
          </div>
          <p className="field-label">Scan for Directions</p>
        </section>

        <p className="closing-line fade-in fade-in-5">Your presence is our blessing ✦</p>
      </article>
    </div>
  )
}

export default App
