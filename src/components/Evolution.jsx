import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import evolutionImage from '../assets/evolution-study.jpg'

const milestones = [
  {
    number: '01',
    title: 'HUMAN INTELLIGENCE',
    text: 'The original operating system. Curious, creative, endlessly capable.',
    state: 'ORIGIN',
  },
  {
    number: '02',
    title: 'MACHINE INTEGRATION',
    text: 'A new connection between human instinct and machine precision.',
    state: 'IN PROGRESS',
  },
  {
    number: '03',
    title: 'CYBERNETIC EVOLUTION',
    text: 'A future authored by the ones who choose to evolve.',
    state: 'NEXT',
  },
]

function Evolution() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="evolution-section section-pad" id="evolution">
      <div className="shell">
        <div className="section-topline">
          <span className="eyebrow"><span className="eyebrow-line" /> A DIFFERENT KIND OF TOMORROW</span>
          <span className="section-counter">01 — THE EVOLUTION</span>
        </div>
        <div className="evolution-heading">
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            THE LINE BETWEEN HUMAN AND MACHINE IS <span>DISAPPEARING.</span>
          </motion.h2>
          <p>Evolution isn’t something that happens to us. It’s something we can design.</p>
        </div>

        <div className="evolution-layout">
          <motion.div
            className="evolution-image-wrap"
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
          >
            <img src={evolutionImage} alt="A humanoid robot emerging from the shadows of a modern laboratory" />
            <div className="evolution-image-overlay" />
            <div className="image-caption">
              <span>FIG. 01 — SYNTHETIC CONSCIOUSNESS</span>
              <span>ARCHIVE / 2089</span>
            </div>
            <div className="image-crosshair" aria-hidden="true">+</div>
            <div className="image-vertical-label">SPECIMEN / 001</div>
          </motion.div>

          <div className="milestones">
            <div className="timeline-rule" aria-hidden="true" />
            {milestones.map((milestone, index) => (
              <motion.article
                className={`milestone${index === 1 ? ' milestone-active' : ''}`}
                key={milestone.number}
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
              >
                <span className="milestone-number">{milestone.number}</span>
                <div className="milestone-copy">
                  <div className="milestone-heading">
                    <h3>{milestone.title}</h3>
                    <span>{milestone.state}</span>
                  </div>
                  <p>{milestone.text}</p>
                </div>
              </motion.article>
            ))}
            <a className="text-link" href="#technology">
              Explore our principles <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Evolution
