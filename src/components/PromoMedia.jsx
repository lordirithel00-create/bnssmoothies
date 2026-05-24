import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  BookOpen, FileText, Flag, Sticker, Presentation,
  Image, ShoppingBag, Shirt, Key, Crown,
} from 'lucide-react';
import { promoMedia } from '../data/products';

const iconMap = {
  BookOpen, FileText, Flag, Sticker, Presentation,
  Image, ShoppingBag, Shirt, Key, Crown,
};

export default function PromoMedia() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Color gradients for cards
  const cardColors = [
    'from-orange-100 to-yellow-50',
    'from-pink-100 to-rose-50',
    'from-green-100 to-emerald-50',
    'from-blue-100 to-cyan-50',
    'from-purple-100 to-violet-50',
    'from-amber-100 to-orange-50',
    'from-teal-100 to-green-50',
    'from-rose-100 to-pink-50',
    'from-lime-100 to-yellow-50',
    'from-cyan-100 to-blue-50',
  ];

  return (
    <section id="promo" className="py-24 px-4 bg-gradient-to-b from-white to-green-50/30 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-bl from-green-100/30 to-transparent rounded-full blur-3xl" />

      <div ref={ref} className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4">
            Media Promosi
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Media Promosi{' '}
            <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
              Pendukung
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Berbagai media promosi yang dirancang untuk memperkuat identitas brand BNS Smoothies
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {promoMedia.map((item, i) => {
            const Icon = iconMap[item.icon] || BookOpen;
            return (
              <motion.div
                key={item.name}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className={`group p-5 rounded-2xl bg-gradient-to-br ${cardColors[i]} border border-white shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer text-center`}
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-white shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-gray-600 group-hover:text-orange-500 transition-colors" />
                </div>
                <p className="font-semibold text-sm text-gray-700 mb-1">{item.name}</p>
                <p className="text-[11px] text-gray-400 leading-tight">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
