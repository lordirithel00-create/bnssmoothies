import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Palette, Droplets, Type, Image, LayoutGrid, Heart } from 'lucide-react';
import { brandIdentityTabs } from '../data/products';

const iconMap = {
  Palette,
  Droplets,
  Type,
  Image,
  LayoutGrid,
  Heart,
};

export default function BrandIdentity() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState('logo');

  const activeContent = brandIdentityTabs.find((t) => t.id === activeTab);
  const Icon = iconMap[activeContent?.icon] || Palette;

  return (
    <section id="brand-identity" className="py-24 px-4 bg-gradient-to-b from-orange-50/30 to-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-orange-100/20 to-transparent rounded-full blur-3xl" />

      <div ref={ref} className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-700 text-sm font-semibold rounded-full mb-4">
            Brand Identity
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Identitas Visual yang Dibangun untuk{' '}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Mudah Diingat
            </span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {brandIdentityTabs.map((tab) => {
            const TabIcon = iconMap[tab.icon] || Palette;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-lg shadow-orange-200/50'
                    : 'bg-white text-gray-600 border border-gray-100 hover:border-orange-200 hover:text-orange-500 shadow-sm'
                }`}
              >
                <TabIcon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-orange-50"
        >
          <div className="flex items-start gap-6">
            <div className="shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-100 to-pink-100 flex items-center justify-center">
              <Icon className="w-8 h-8 text-orange-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{activeContent?.label}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{activeContent?.content}</p>

              {/* Color palette visualization */}
              {activeContent?.colors && (
                <div className="mt-8">
                  <p className="text-sm font-semibold text-gray-500 mb-4">Palet Warna Brand:</p>
                  <div className="flex flex-wrap gap-4">
                    {activeContent.colors.map((color, i) => (
                      <motion.div
                        key={color}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="group relative"
                      >
                        <div
                          className="w-16 h-16 rounded-2xl shadow-lg cursor-pointer transition-transform hover:scale-110"
                          style={{ backgroundColor: color }}
                        />
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                          {color}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Brand personality traits */}
              {activeContent?.traits && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {activeContent.traits.map((trait, i) => (
                    <motion.span
                      key={trait}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.08 }}
                      className="px-4 py-2 bg-gradient-to-r from-orange-50 to-pink-50 text-orange-600 font-medium rounded-full border border-orange-100 text-sm"
                    >
                      {trait}
                    </motion.span>
                  ))}
                </div>
              )}

              {/* Logo visual for logo tab */}
              {activeTab === 'logo' && (
                <div className="mt-8 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-40 h-40 rounded-3xl bg-gradient-to-br from-orange-400 via-pink-400 to-green-400 flex items-center justify-center shadow-2xl"
                  >
                    <div className="text-center">
                      <p className="text-3xl font-black text-white">BNS</p>
                      <p className="text-xs text-white/80 font-medium">Smoothies</p>
                      <span className="text-2xl">🍹</span>
                    </div>
                  </motion.div>
                </div>
              )}

              {/* Typography for typography tab */}
              {activeTab === 'typography' && (
                <div className="mt-8 space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">Heading Font</p>
                    <p className="text-3xl font-black text-gray-800" style={{ fontFamily: 'Nunito' }}>Nunito Bold</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">Body Font</p>
                    <p className="text-xl text-gray-700" style={{ fontFamily: 'Poppins' }}>Poppins Regular</p>
                  </div>
                </div>
              )}

              {/* Illustration for illustration tab */}
              {activeTab === 'illustration' && (
                <div className="mt-8 flex flex-wrap justify-center gap-6">
                  {['🥭', '🥑', '🍓', '🍈'].map((emoji, i) => (
                    <motion.div
                      key={emoji}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center text-4xl hover:scale-110 transition-transform cursor-pointer"
                    >
                      {emoji}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
