import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import showcaseImage from '../assets/evolution-study.jpg'

function Showcase() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="showcase-section shell" id="contact">
      <div className="showcase-panel">
        <img className="showcase-image" src={showcaseImage} alt="" aria-hidden="true" />
        <div className="showcase-overlay" />
        <div className="showcase-grid" />
        <div className="showcase-content">
          <span className="eyebrow"><span className="eyebrow-line" /> THE FUTURE IS A CHOICE</span>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            EVOLVE<br />BEYOND <span>LIMITS.</span>
          </motion.h2>
          <p>The next version of you is waiting. The question is — are you?</p>
          <a className="button button-primary" href="mailto:hello@cyborg.future">
            Begin your evolution <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="showcase-coordinate">CYBORG LABS<br />TOKYO / 2089</div>
        <div className="showcase-caption">HUMAN POTENTIAL, REIMAGINED</div>
      </div>
    </section>
  )
}

export default Showcase
