import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', brand: '', issue: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Format the message for WhatsApp
    const message = `Hello Imran,\n\nI have a device that needs repair. Here are the details:\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Device:* ${form.brand}\n*Issue:* ${form.issue}\n\nPlease let me know the next steps.`
    
    // Imran's WhatsApp number
    const whatsappNumber = '919819232255'
    
    // Create the wa.me link with the URL encoded message
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    
    // Open in a new tab
    window.open(whatsappUrl, '_blank')
    
    // Show the visual success state on the website
    setSent(true)
  }

  return (
    <section id="contact" ref={ref} className="py-28 px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-xs text-blue-400 uppercase tracking-[0.2em] font-semibold mb-4"
        >
          Get In Touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl lg:text-5xl font-extrabold font-manrope"
        >
          Send us your
          <br />
          <span className="gradient-text-blue">device problems.</span>
        </motion.h2>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16">
        {/* Left: form */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass-strong rounded-3xl p-8"
        >
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full py-10 text-center gap-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <CheckCircle2 size={56} className="text-blue-400" />
              </motion.div>
              <h3 className="text-2xl font-bold font-manrope">Request Received!</h3>
              <p className="text-gray-400 text-sm">Imran or a technician will call you shortly.</p>
            </div>
          ) : (
            <>
              <h3 className="text-xl font-bold font-manrope mb-6">Device Assessment Form</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: 'name', label: 'Your Name', placeholder: 'Karan Sharma', type: 'text' },
                  { id: 'phone', label: 'Phone Number', placeholder: '+91 98765 43210', type: 'tel' },
                  { id: 'brand', label: 'Device Name / Brand / Model', placeholder: 'Dell XPS 15, HP Pavilion...', type: 'text' },
                ].map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="block text-xs text-gray-400 font-medium mb-1.5 uppercase tracking-wider">
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      type={field.type}
                      placeholder={field.placeholder}
                      required
                      value={form[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 transition-all duration-200"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="issue" className="block text-xs text-gray-400 font-medium mb-1.5 uppercase tracking-wider">
                    Problem Details / Error Messages
                  </label>
                  <textarea
                    id="issue"
                    rows={3}
                    placeholder="Screen is cracked, data recovery needed, keyboard not working…"
                    required
                    value={form.issue}
                    onChange={(e) => setForm({ ...form, issue: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 transition-all duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-glow w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white text-sm mt-2"
                >
                  <Send size={15} />
                  Send Request
                </button>
              </form>
            </>
          )}
        </motion.div>

        {/* Right: info + map */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex flex-col gap-6"
        >
          {/* Quick contact cards */}
          {[
            {
              icon: <Phone size={20} className="text-blue-400" />,
              label: 'Call Imran Shaikh',
              value: '+91 9819232255',
              href: 'tel:+919819232255',
              sub: 'Alt: 9136547734',
            },
            {
              icon: <MessageCircle size={20} className="text-green-400" />,
              label: 'WhatsApp',
              value: 'Chat on WhatsApp',
              href: 'https://wa.me/919819232255',
              sub: 'Usually replies in minutes',
            },
            {
              icon: <MapPin size={20} className="text-blue-400" />,
              label: 'Shop Address',
              value: 'Shop No. 29, Aradhana Tower',
              href: 'https://maps.google.com/maps?q=Aradhana+Tower,+Oshiwara',
              sub: 'Oshiwara, Jogeshwari (W), Mumbai - 400102',
            },
            {
              icon: <Clock size={20} className="text-blue-400" />,
              label: 'Email Address',
              value: 'i.vision.tech786@gmail.com',
              href: 'mailto:i.vision.tech786@gmail.com',
              sub: 'For large corporate inquiries',
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 glass rounded-2xl p-5 border border-white/5 hover:border-blue-400/25 transition-colors duration-300 group block"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-blue-500/10 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{item.label}</p>
                    <p className="text-sm font-semibold text-white mt-0.5">{item.value}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{item.sub}</p>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-4 glass rounded-2xl p-5 border border-white/5">
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{item.label}</p>
                    <p className="text-sm font-semibold text-white mt-0.5">{item.value}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{item.sub}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
