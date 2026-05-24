import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { products } from '../data/products';

function ProductCard({ product, index }) {
  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`relative group p-8 rounded-3xl border-2 ${product.borderColor} ${product.bgColor} shadow-lg hover:shadow-2xl ${product.glowColor} transition-all duration-500 overflow-hidden`}
    >
      {/* Gradient overlay on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`} />

      {/* Fresh Fruit badge */}
      <motion.div
        className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-white/80 rounded-full shadow-sm"
        whileHover={{ scale: 1.1 }}
      >
        <Sparkles className="w-3 h-3 text-orange-500" />
        <span className="text-xs font-semibold text-orange-600">Fresh Fruit</span>
      </motion.div>

      {/* Emoji fruit */}
      <motion.div
        className="text-6xl md:text-7xl mb-6"
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
      >
        {product.emoji}
      </motion.div>

      {/* Product name */}
      <h3 className={`text-2xl font-bold ${product.textColor} mb-2`}>{product.name}</h3>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed mb-4">{product.description}</p>

      {/* Volume */}
      <div className="flex items-center gap-2">
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${product.color} flex items-center justify-center`}>
          <span className="text-white text-xs font-bold">{product.volume.replace('ml', '')}</span>
        </div>
        <span className="text-sm text-gray-500 font-medium">{product.volume}</span>
      </div>

      {/* Bottom gradient line */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
    </motion.div>
  );
}

export default function ProductVariants() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="variants" className="py-24 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-0 w-64 h-64 bg-gradient-to-br from-yellow-100/40 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-64 h-64 bg-gradient-to-bl from-pink-100/40 to-transparent rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-pink-100 text-pink-700 text-sm font-semibold rounded-full mb-4">
            Produk Kami
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            4 Varian Rasa{' '}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Buah Asli
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Pilihan smoothies segar dengan bahan buah asli berkualitas
          </p>
        </motion.div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
