import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2 } from 'lucide-react'

const trustImages = [
  {
    src: '/store/shop-outside.jpg',
    alt: 'I VISION TECH Shop Front',
    span: 'row-span-2',
  },
  {
    src: '/store/pamphlet-1.jpg',
    alt: 'I VISION TECH Services Menu',
    span: '',
  },
  {
    src: '/store/pamphlet-2.jpg',
    alt: 'I VISION TECH Detailed Services',
    span: '',
  },
]

const credentials = [
  'All brands: Dell, HP, Lenovo, ASUS, Acer, Apple, etc.',
  'Motherboard & circuit chip-level repair experts.',
  'Advanced data recovery: HDD, SSD, Dead devices.',
  'CCTV installation & LED TV panel repair.',
  'Second-hand laptops & desktop setup.',
  'Reliable networking and printer AMC.',
]

export default function Trust() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-28 bg-[#0B0F14] relative overflow-hidden">
      {/* Background gradient blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: image mosaic */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 grid-rows-2 gap-4 h-[350px] md:h-[500px]"
          >
            {trustImages.map((img, i) => (
              <motion.div
                key={img.alt}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative rounded-2xl overflow-hidden ${img.span} ${i === 0 ? 'row-span-2' : ''}`}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            ))}
          </motion.div>

          {/* Right: content */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-xs text-blue-400 uppercase tracking-[0.2em] font-semibold mb-4"
            >
              Why Choose Us
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl lg:text-5xl font-extrabold font-manrope mb-6"
            >
              Your local
              <br />
              <span className="gradient-text-blue">technology experts.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-gray-400 leading-relaxed mb-8 text-base"
            >
              Situated at Aradhana Tower, Jogeshwari (W), we offer transparent and comprehensive hardware and software solutions under one roof. No hidden fees, just pure professional engineering.
            </motion.p>

            {/* Credential list */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-3"
            >
              {credentials.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <CheckCircle2 size={16} className="text-blue-400 shrink-0" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            {/* CTA */}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="btn-glow inline-flex items-center gap-2 mt-10 px-7 py-3.5 rounded-2xl font-semibold text-white text-sm"
            >
              Visit Our Shop Today
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
