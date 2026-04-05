import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HardDrive, MonitorCheck, Settings } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: 'easeOut' },
  }),
}

export default function VisualStory() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-28 px-6 lg:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Section label */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        custom={0}
        className="text-xs text-blue-400 uppercase tracking-[0.2em] font-semibold mb-4"
      >
        I VISION TECH
      </motion.p>

      {/* Asymmetric layout: text left, big image right */}
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-stretch">
        {/* Left: text content */}
        <div className="flex flex-col justify-between">
          <div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={1}
              className="text-4xl lg:text-5xl font-extrabold leading-tight font-manrope mb-6"
            >
              Every device handled
              <br />
              <span className="gradient-text-blue">safely &amp; professionally.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={2}
              className="text-gray-400 text-base leading-relaxed mb-5"
            >
              Led by Imran Shaikh, I VISION TECH brings years of hands-on expertise to solve the most complex hardware and software problems. We are dedicated to providing fast and reliable service for your sensitive devices.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={3}
              className="text-gray-500 text-sm leading-relaxed"
            >
              We specialize in deep-level hardware works. From dead circuit chip-level repair to advanced data recovery, you are in safe hands at our Jogeshwari lab.
            </motion.p>
          </div>

          {/* Credential cards */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={4}
            className="grid grid-cols-1 gap-4 mt-10"
          >
            {[
              {
                icon: <HardDrive size={20} className="text-blue-400" />,
                title: 'Expert Data Recovery',
                desc: 'HDD, SSD, Pen drives, memory cards, and dead/formatted devices.',
              },
              {
                icon: <Settings size={20} className="text-blue-400" />,
                title: 'Chip-Level Repairs',
                desc: 'Advanced motherboard repairs, screen and hardware upgrades.',
              },
              {
                icon: <MonitorCheck size={20} className="text-blue-400" />,
                title: 'CCTV & TV Repair',
                desc: 'LED/LCD TV panel & circuit replacements. CCTV installation for homes & offices.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-blue-400/20 border border-white/5 transition-colors duration-300"
              >
                <div className="shrink-0 w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <p className="font-semibold text-sm text-white font-manrope">{item.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: big editorial image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 40 }}
          animate={inView ? { opacity: 1, scale: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          className="relative mt-8 lg:mt-0"
        >
          {/* Main tall image */}
          <div className="relative rounded-3xl overflow-hidden h-[400px] sm:h-[500px] lg:h-full lg:min-h-[600px]">
            <img
              src="/store/story.jpg"
              alt="I VISION TECH Repair Center"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/60 via-transparent to-transparent" />
          </div>

          {/* Floating accent card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute -bottom-4 left-4 sm:-bottom-6 sm:-left-6 glass-strong rounded-2xl p-4 shadow-xl border border-blue-400/10"
          >
            <p className="text-xs text-gray-500 mb-1">Direct Contact</p>
            <p className="text-xl font-extrabold font-manrope gradient-text-blue">+91 9819232255</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
