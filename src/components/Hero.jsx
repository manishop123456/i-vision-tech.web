import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, ShoppingCart, Shield, Clock } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-[#0B0F14]">
      {/* Parallax hero image */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="/store/hero.jpg"
          alt="I VISION TECH Repair Shop Action"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14] via-[#0B0F14]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-transparent to-[#0B0F14]/40" />
      </motion.div>

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-600/15 blur-[100px] pointer-events-none" />

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-16 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-blue-300 font-medium">Welcome to I VISION TECH Repairing Centre</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-manrope text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-5"
          >
            <span className="gradient-text">Expert Laptop</span>
            <br />
            <span className="text-white">&amp; Computer</span>
            <br />
            <span className="gradient-text-blue">Repair Services.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-base sm:text-lg text-gray-300 font-light leading-relaxed mb-6 max-w-xl"
          >
            We provide expert repair services for all laptop and computer brands, fixing both hardware and software problems with fast and reliable service.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mb-8 text-xs sm:text-sm font-semibold text-white/90 bg-blue-600/20 border border-blue-500/30 px-5 py-3 rounded-xl inline-block"
          >
            ✨ WE ALSO DEAL IN SECOND HAND LAPTOP, REFURB LAPTOP AND COMPUTER.
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="btn-glow inline-flex w-full sm:w-auto justify-center items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-white text-base"
            >
              Get Free Diagnosis
              <ArrowRight size={18} />
            </a>
            <a
              href="https://wa.me/919819232255"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-white text-base bg-green-600 hover:bg-green-500 transition-all duration-300"
            >
              WhatsApp Us
            </a>
          </motion.div>

          {/* Quick trust pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="flex flex-wrap gap-3 mt-10"
          >
            {[
              { icon: <Clock size={14} />, text: 'Fast & Reliable' },
              { icon: <Shield size={14} />, text: 'Data Handled Safely' },
              { icon: <ShoppingCart size={14} />, text: 'Refurb Laptops Available' },
            ].map((item) => (
              <span
                key={item.text}
                className="inline-flex items-center gap-1.5 text-xs text-gray-300 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full backdrop-blur-md"
              >
                <span className="text-blue-400">{item.icon}</span>
                {item.text}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
