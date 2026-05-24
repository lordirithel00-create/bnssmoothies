import { motion } from 'framer-motion';
import { MapPin, Droplets, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-gradient-to-b from-white to-orange-50 pt-16 pb-8 px-4 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <img src="/icon.svg" alt="BNS Smoothies" className="w-12 h-12" />
              <div>
                <h3 className="font-black text-xl bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                  BNS Smoothies
                </h3>
                <p className="text-xs text-gray-400">Fresh Fruit Smoothies</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed italic">
              Segar, Sehat, dan Siap Menemani Harimu
            </p>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-bold text-gray-700 mb-4">Lokasi</h4>
            <div className="flex items-start gap-2 text-gray-500 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" />
              <span>Kotabumi, Tangerang<br />Banten, Indonesia</span>
            </div>
          </motion.div>

          {/* Variants */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-bold text-gray-700 mb-4">Varian Rasa</h4>
            <div className="flex flex-wrap gap-2">
              {['Mangga', 'Alpukat', 'Strawberry', 'Durian'].map((item) => (
                <span key={item} className="px-3 py-1.5 bg-white rounded-full text-xs text-gray-600 border border-gray-100 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-2 text-gray-500 text-sm">
              <Phone className="w-4 h-4 mt-0.5 text-green-500 shrink-0" />
              <span>Hubungi via WhatsApp untuk pemesanan</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-orange-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            &copy; 2024 BNS Smoothies. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Droplets className="w-4 h-4 text-orange-300" />
            <span>Fresh Fruit Smoothies - Kotabumi Tangerang</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
