import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ScanLine } from 'lucide-react'
import heroImage from '../assets/cyborg-portrait.jpg'

function Hero() {
  const reduceMotion = useReducedMotion()
  const enter = (delay = 0) => reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] } }

  return (
    <section className="hero-section shell" id="home">
      <div className="hero-copy">
        <motion.div className="eyebrow hero-eyebrow" {...enter(0.1)}>
          <span className="eyebrow-line" />
          THE NEXT EVOLUTION OF HUMANITY
        </motion.div>
        <motion.h1 {...enter(0.2)}>
          HUMANITY<span className="headline-comma">,</span>
          <br />
          <span className="headline-accent">REDEFINED.</span>
        </motion.h1>
        <motion.p className="hero-description" {...enter(0.32)}>
          Where human intelligence meets artificial evolution. Discover a future without biological limitations.
        </motion.p>
        <motion.div className="hero-actions" {...enter(0.43)}>
          <a className="button button-primary" href="#evolution">
            Explore the future <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="button button-quiet" href="#technology">
            <span className="play-mark" aria-hidden="true">↗</span>
            Discover our vision
          </a>
        </motion.div>
        <motion.div className="hero-bottom" {...enter(0.55)}>
          <div className="system-status">
            <span className="status-light" />
            <span>SYSTEM ONLINE</span>
            <span className="status-divider">/</span>
            <span>2089</span>
          </div>
          <a className="scroll-cue" href="#evolution" aria-label="Scroll to evolution">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-image-frame">
          <img className="hero-image" src={heroImage} alt="A person exploring a vivid virtual world through a futuristic headset" />
          <div className="image-vignette" />
          <div className="image-grid" />
        </div>
        <div className="visual-topline">
          <span>SUBJECT 01 — AUGMENTED HUMAN</span>
          <ScanLine size={15} strokeWidth={1.4} aria-hidden="true" />
        </div>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="reticle reticle-one" />
        <div className="reticle reticle-two" />
        <div className="hud-tag hud-tag-top">
          <span className="hud-tag-label">NEURAL SYNC</span>
          <span className="hud-tag-value">99.8<span>%</span></span>
          <span className="hud-tag-line" />
        </div>
        <div className="hud-tag hud-tag-bottom">
          <span className="hud-tag-line" />
          <span className="hud-tag-label">BIO / SYNTHETIC</span>
          <span className="hud-tag-value">IN PERFECT <span>HARMONY</span></span>
        </div>
        <div className="visual-coordinate">35° 41′ 22.2″ N<br />139° 41′ 30.1″ E</div>
        <div className="visual-index"><span>01</span> / 04</div>
      </motion.div>
      <div className="hero-side-note">A NEW HUMAN ERA — EST. 2089</div>
    </section>
  )
}

export default Hero
