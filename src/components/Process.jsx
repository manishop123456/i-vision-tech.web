import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Search, Wrench, FlaskConical, PackageCheck } from 'lucide-react'

const steps = [
  {
    icon: <Search size={24} />,
    number: '01',
    title: 'Diagnose',
    desc: 'We run a comprehensive hardware + software diagnostic in under 30 minutes. No guesswork.',
  },
  {
    icon: <Wrench size={24} />,
    number: '02',
    title: 'Repair',
    desc: 'Certified engineers perform the repair using precision tools and OEM-grade components.',
  },
  {
    icon: <FlaskConical size={24} />,
    number: '03',
    title: 'Stress Test',
    desc: 'Every repair passes a 2-hour stress test including thermal, CPU, GPU, and memory validation.',
  },
  {
    icon: <PackageCheck size={24} />,
    number: '04',
    title: 'Deliver',
    desc: 'Secured packaging, a digital service report, and 90-day warranty. Your laptop, fully restored.',
  },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#111827]/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs text-blue-400 uppercase tracking-[0.2em] font-semibold mb-4"
          >
            How It Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold font-manrope"
          >
            The TechCore
            <br />
            <span className="gradient-text-blue">Process.</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[2.75rem] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group text-center"
              >
                {/* Icon circle */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-[4.5rem] h-[4.5rem] rounded-full glass border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:border-blue-400/50 group-hover:bg-blue-500/10 transition-all duration-300">
                    {step.icon}
                  </div>
                  {/* Step number */}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center font-manrope">
                    {i + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-manrope mb-3 text-white">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
