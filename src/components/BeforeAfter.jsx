import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function BeforeAfter() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef(null)

  const handleMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setSliderPos((x / rect.width) * 100)
  }

  return (
    <section ref={ref} className="py-28 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-center">
        {/* Left: text */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs text-blue-400 uppercase tracking-[0.2em] font-semibold mb-4"
          >
            Transformation
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold font-manrope mb-6"
          >
            Before.
            <br />
            <span className="gradient-text-blue">After we're done.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-gray-400 leading-relaxed mb-8 text-base"
          >
            Every laptop that walks in gets treated as if it's our own. From cosmetic damage to deep chip-level failures — we restore, not just replace.
          </motion.p>

          {/* Stat blocks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex gap-8"
          >
            {[{ val: '98%', lbl: 'Successfully repaired' }, { val: '1-3 days', lbl: 'Average completion' }].map((s) => (
              <div key={s.lbl}>
                <p className="text-3xl font-extrabold font-manrope gradient-text-blue">{s.val}</p>
                <p className="text-sm text-gray-500 mt-1">{s.lbl}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: slider */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden select-none"
          ref={containerRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          style={{ cursor: 'ew-resize' }}
        >
          <div className="relative h-[420px]">
            {/* REPLACE WITH REAL SHOP IMAGE — After (repaired laptop) */}
            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=80"
              alt="Repaired laptop, clean and working"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* REPLACE WITH REAL SHOP IMAGE — Before (damaged laptop) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=900&q=80"
                alt="Damaged laptop with broken screen before repair"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
              />
              {/* Overlay label */}
              <div className="absolute top-4 left-4 glass rounded-xl px-3 py-1.5">
                <span className="text-xs font-bold text-red-400">BEFORE</span>
              </div>
            </div>

            {/* After label */}
            <div className="absolute top-4 right-4 glass rounded-xl px-3 py-1.5">
              <span className="text-xs font-bold text-green-400">AFTER</span>
            </div>

            {/* Slider handle */}
            <div
              className="absolute top-0 bottom-0 z-10 flex items-center justify-center"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="w-0.5 h-full bg-white/70" />
              <div className="absolute w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center">
                <ChevronLeft size={14} className="text-gray-800" />
                <ChevronRight size={14} className="text-gray-800" />
              </div>
            </div>
          </div>

          {/* Hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-2 text-xs text-gray-400 pointer-events-none">
            ← Drag to compare →
          </div>
        </motion.div>
      </div>
    </section>
  )
}
