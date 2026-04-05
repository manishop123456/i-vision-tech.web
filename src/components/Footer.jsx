import { Globe, Share2, Mail } from 'lucide-react'

const links = {
  Services: ['Laptop Repair', 'Data Recovery', 'CCTV Setup', 'TV Repair', 'Refurb Laptops'],
  Company: ['Jogeshwari West', 'Testimonials', 'Process', 'Contact Us'],
  Contact: ['+91 9819232255', 'i.vision.tech786@gmail.com', 'Aradhana Tower, Shop 29', 'Mon–Sun: Call Us'],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-white/5 border border-white/10">
                <img src="/store/logo.png" alt="I VISION TECH Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-manrope font-bold text-lg text-white tracking-tight">I VISION TECH</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Providing expert repair services for laptops, computers, data recovery, TV, and CCTV installations.
            </p>
            <div className="flex gap-3 mt-6">
              {[Globe, Share2, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href={i === 2 ? "mailto:i.vision.tech786@gmail.com" : "#"}
                  className="w-9 h-9 rounded-xl glass border border-white/8 flex items-center justify-center text-gray-500 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <p className="text-xs font-semibold text-white uppercase tracking-widest mb-5">{heading}</p>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href={heading === 'Contact' ? (item.includes('@') ? `mailto:${item}` : `tel:${item}`) : '#'} className="text-sm text-gray-500 hover:text-gray-200 transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">© 2026 I VISION TECH Repairing Centre. All rights reserved. | Mumbai, India</p>
          <div className="flex items-center gap-1.5 text-xs text-gray-700">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            We deal in second-hand &amp; refurb laptops!
          </div>
        </div>
      </div>
    </footer>
  )
}
