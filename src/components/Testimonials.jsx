import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Graphic Designer, Andheri',
    avatar: 'AM',
    rating: 5,
    text: 'My MacBook Pro had a liquid damage issue and 3 other places told me to buy a new one. TechCore fixed it in 2 days. The transparency throughout the process was unreal.',
  },
  {
    name: 'Priya Nair',
    role: 'Architect, Bandra',
    avatar: 'PN',
    rating: 5,
    text: 'Lost 4 years of project files when my SSD failed. TechCore recovered 98% of the data. I was in tears of relief. These people are absolute lifesavers.',
  },
  {
    name: 'Rohan Sharma',
    role: 'Software Engineer, Powai',
    avatar: 'RS',
    rating: 5,
    text: 'Keyboard replacement done in under 2 hours while I worked from their waiting lounge. Clean, professional space. Felt like an Apple Store but smarter.',
  },
  {
    name: 'Kavya Desai',
    role: 'Founder, D2C Brand',
    avatar: 'KD',
    rating: 5,
    text: 'My Dell XPS had a weird overheating issue. They gave me a full diagnostic report as a PDF. No other repair shop in Mumbai does this. Absolutely brilliant.',
  },
  {
    name: 'Sameer Kulkarni',
    role: 'CA, Dadar',
    avatar: 'SK',
    rating: 5,
    text: 'Used them twice now. Once for a screen replacement, once for a motherboard issue. Both times: fair pricing, fast work, warranty honored. Will recommend to everyone.',
  },
  {
    name: 'Ananya Joshi',
    role: 'Content Creator, Malad',
    avatar: 'AJ',
    rating: 5,
    text: 'My ASUS gaming laptop was making horrible noises. TechCore cleaned the fans, replaced thermal paste, and it runs like new. Performance increased significantly!',
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  // Split into two columns for masonry-ish effect
  const col1 = testimonials.slice(0, 3)
  const col2 = testimonials.slice(3, 6)

  return (
    <section ref={ref} className="py-28 px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs text-blue-400 uppercase tracking-[0.2em] font-semibold mb-4"
          >
            Client Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold font-manrope"
          >
            Trusted by
            <br />
            <span className="gradient-text-blue">4,800+ Mumbaikars.</span>
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl px-6 py-4 text-center"
        >
          <div className="flex justify-center mb-1">
            <StarRating count={5} />
          </div>
          <p className="text-2xl font-extrabold font-manrope gradient-text-blue">4.9 / 5</p>
          <p className="text-xs text-gray-500 mt-0.5">Google · 600+ reviews</p>
        </motion.div>
      </div>

      {/* Two-column masonry grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass rounded-3xl p-6 border border-white/5 hover:border-blue-400/20 transition-colors duration-300 flex flex-col gap-4"
          >
            {/* Quote icon */}
            <Quote size={20} className="text-blue-500/50" />

            {/* Review text */}
            <p className="text-sm text-gray-300 leading-relaxed flex-1">"{t.text}"</p>

            {/* Footer */}
            <div className="flex items-center gap-3 pt-2 border-t border-white/5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-xs font-bold text-white shrink-0">
                {t.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate font-manrope">{t.name}</p>
                <p className="text-xs text-gray-500 truncate">{t.role}</p>
              </div>
              <StarRating count={t.rating} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
