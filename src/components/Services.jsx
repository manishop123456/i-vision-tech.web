import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const services = [
  {
    id: 'laptop',
    title: 'Laptop & Computer Repair',
    tagline: 'Hardware & Software',
    desc: 'Motherboard & circuit chip-level repair. Screen, keyboard, battery replacement. Advance upgrades (RAM/SSD) & OS installation.',
    price: 'Expert Diagnostics',
    image: '/store/hero.jpg',
    alt: 'Laptop motherboard repair',
    tags: ['Chip-level', 'Screens', 'Upgrades'],
  },
  {
    id: 'data',
    title: 'Data Recovery',
    tagline: 'Your Memories Matter',
    desc: 'Specializing in HDD, SSD, Pen Drive & Memory card data recovery. Rescue data from dead or formatting drives safely.',
    price: 'Secure Recovery',
    image: '/store/story.jpg',
    alt: 'Hard drive data recovery',
    tags: ['HDD', 'SSD', 'Dead Drives'],
  },
  {
    id: 'cctv',
    title: 'CCTV Installation',
    tagline: 'Security & Surveillance',
    desc: 'Setup and repair of CCTV camera systems for homes, shops, and offices. Includes remote mobile viewing configuration.',
    price: 'Professional Setup',
    image: '/store/service-cctv.jpg',
    alt: 'CCTV Security Camera',
    tags: ['Installation', 'Mobile View', 'Office Setup'],
  },
  {
    id: 'tv',
    title: 'LED / LCD TV Repair',
    tagline: 'Perfect Picture Again',
    desc: 'Panel, circuit, and backlight replacements. Troubleshooting smart TV software updates and detailed TV motherboard repairs.',
    price: 'Home Entertainment',
    image: '/store/hero.jpg',
    alt: 'Television screen display',
    tags: ['LED/LCD', 'Backlight', 'Panel Fix'],
  },
  {
    id: 'networking',
    title: 'Networking & Printers',
    tagline: 'Stay Connected',
    desc: 'Wi-Fi and LAN setup for fast connectivity. Complete printer installation and AMC (Annual Maintenance Contracts) services.',
    price: 'Reliable Connections',
    image: '/store/story.jpg',
    alt: 'Network router and cables',
    tags: ['Wi-Fi / LAN', 'Printers', 'AMC'],
  },
  {
    id: 'secondhand',
    title: 'Refurbished Laptops',
    tagline: 'Quality On A Budget',
    desc: 'We deal in high-quality second-hand and refurbished laptops and computers. Fully tested, cleaned, and performance benchmarked.',
    price: 'Great Deals',
    image: '/store/shop-outside.jpg',
    alt: 'Clean working laptops',
    tags: ['Second-Hand', 'Refurbs', 'Tested'],
  },
]

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/5 hover:border-blue-500/30 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <motion.img
          src={service.image}
          alt={service.alt}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/40 to-transparent" />

        {/* Price tag */}
        <div className="absolute top-4 right-4 glass rounded-xl px-3 py-1.5">
          <span className="text-xs font-semibold text-blue-300">{service.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#111827] p-6 h-full border-t flex flex-col border-transparent">
        <p className="text-xs text-blue-400 font-medium mb-1 tracking-wider uppercase">{service.tagline}</p>
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-xl font-bold font-manrope text-white">{service.title}</h3>
          <motion.div
            animate={{ rotate: hovered ? 45 : 0, opacity: hovered ? 1 : 0.3 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight size={20} className="text-blue-400 shrink-0 mt-0.5" />
          </motion.div>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-grow">{service.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {service.tags.map((tag) => (
            <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/8">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom glow line on hover */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
      />
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" ref={ref} className="py-28 px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs text-blue-400 uppercase tracking-[0.2em] font-semibold mb-4"
          >
            Our Offerings
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-extrabold font-manrope"
          >
            All Your Tech
            <br />
            <span className="gradient-text-blue">Solutions In One Place.</span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-gray-400 text-sm max-w-xs leading-relaxed lg:text-right"
        >
          Expert troubleshooting across laptops, screens, networking, and home entertainment.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>
    </section>
  )
}
