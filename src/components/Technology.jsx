import { motion, useReducedMotion } from 'framer-motion'
import { Activity, AudioLines, BrainCircuit, MoveUpRight } from 'lucide-react'

const technologies = [
  {
    id: 'TECH / 001',
    title: 'NEURAL INTERFACE',
    description: 'Direct integration between human cognition and advanced machine intelligence.',
    icon: BrainCircuit,
    metric: 'THOUGHT → ACTION',
    className: 'tech-card-neural',
  },
  {
    id: 'TECH / 002',
    title: 'CYBERNETIC AUGMENTATION',
    description: 'Advanced mechanical enhancements that extend human physical capabilities.',
    icon: Activity,
    metric: 'BEYOND BIOLOGICAL',
    className: 'tech-card-augment',
  },
  {
    id: 'TECH / 003',
    title: 'ARTIFICIAL PERCEPTION',
    description: 'Intelligent sensory systems that expand the boundaries of human perception.',
    icon: AudioLines,
    metric: 'SENSE THE UNSEEN',
    className: 'tech-card-perception',
  },
]

function Technology() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="technology-section section-pad" id="technology">
      <div className="shell">
        <div className="section-topline">
          <span className="eyebrow"><span className="eyebrow-line" /> PURPOSE-BUILT FOR THE UNKNOWN</span>
          <span className="section-counter">02 — THE TECHNOLOGY</span>
        </div>
        <div className="technology-heading">
          <h2>ENGINEERED FOR <span>WHAT’S NEXT.</span></h2>
          <p>Not upgrades. New possibilities.</p>
        </div>

        <div className="technology-grid">
          {technologies.map((technology, index) => {
            const Icon = technology.icon
            return (
              <motion.article
                className={`tech-card ${technology.className}`}
                key={technology.id}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: index * 0.12 }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
              >
                <div className="tech-card-top">
                  <span>{technology.id}</span>
                  <MoveUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
                </div>
                <div className="tech-graphic" aria-hidden="true">
                  <div className="graphic-orbit graphic-orbit-one" />
                  <div className="graphic-orbit graphic-orbit-two" />
                  <div className="graphic-core"><Icon size={28} strokeWidth={1.25} /></div>
                  <span className="graphic-dot" />
                  <span className="graphic-tick graphic-tick-one" />
                  <span className="graphic-tick graphic-tick-two" />
                </div>
                <div className="tech-card-content">
                  <p className="tech-metric">{technology.metric}</p>
                  <h3>{technology.title}</h3>
                  <p className="tech-description">{technology.description}</p>
                </div>
                <div className="tech-card-footer">
                  <span>CYBORG SYSTEMS</span>
                  <span>↗</span>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Technology
