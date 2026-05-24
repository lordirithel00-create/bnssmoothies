import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, User, Phone, ShoppingCart, MessageSquare, Plus, Minus } from 'lucide-react';
import { products, OWNER_WHATSAPP } from '../data/products';

export default function OrderForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    variant: '',
    quantity: 1,
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Nama wajib diisi';
    if (!form.whatsapp.trim()) newErrors.whatsapp = 'Nomor WhatsApp wajib diisi';
    else if (!/^[0-9+]{10,15}$/.test(form.whatsapp.replace(/\s/g, '')))
      newErrors.whatsapp = 'Nomor WhatsApp tidak valid';
    if (!form.variant) newErrors.variant = 'Pilih varian smoothies';
    if (form.quantity < 1) newErrors.quantity = 'Jumlah minimal 1';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedProduct = products.find((p) => p.fruit === form.variant);
    const message = [
      `Halo BNS Smoothies!`,
      ``,
      `Saya ingin memesan:`,
      `- Nama: ${form.name}`,
      `- No. WA: ${form.whatsapp}`,
      `- Menu: ${selectedProduct?.name || form.variant}`,
      `- Jumlah: ${form.quantity} cup`,
      form.notes ? `- Catatan: ${form.notes}` : '',
      ``,
      `Mohon konfirmasi ketersediaan. Terima kasih!`,
    ]
      .filter(Boolean)
      .join('\n');

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodedMessage}`;
    window.open(waUrl, '_blank');
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <section id="order" className="py-24 px-4 bg-gradient-to-b from-white to-orange-50/50 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-bl from-orange-100/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-gradient-to-tr from-pink-100/30 to-transparent rounded-full blur-3xl" />

      <div ref={ref} className="max-w-3xl mx-auto relative">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-700 text-sm font-semibold rounded-full mb-4">
            Pemesanan
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800">
            Pesan{' '}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Sekarang
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto">
            Isi form di bawah dan pesanan akan langsung dikirim ke WhatsApp kami
          </p>
        </motion.div>

        <motion.form
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-orange-50"
        >
          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <User className="w-4 h-4 text-orange-500" />
                Nama Lengkap
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Masukkan nama kamu"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-0 ${
                  errors.name
                    ? 'border-red-300 focus:border-red-400 bg-red-50/50'
                    : 'border-gray-100 focus:border-orange-300 bg-gray-50/50'
                }`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* WhatsApp */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Phone className="w-4 h-4 text-green-500" />
                Nomor WhatsApp
              </label>
              <input
                type="tel"
                value={form.whatsapp}
                onChange={(e) => updateField('whatsapp', e.target.value)}
                placeholder="08xxxxxxxxxx"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-0 ${
                  errors.whatsapp
                    ? 'border-red-300 focus:border-red-400 bg-red-50/50'
                    : 'border-gray-100 focus:border-orange-300 bg-gray-50/50'
                }`}
              />
              {errors.whatsapp && <p className="text-red-500 text-xs mt-1">{errors.whatsapp}</p>}
            </div>

            {/* Variant */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <ShoppingCart className="w-4 h-4 text-pink-500" />
                Pilihan Menu
              </label>
              <div className="grid grid-cols-2 gap-3">
                {products.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => updateField('variant', p.fruit)}
                    className={`p-3 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                      form.variant === p.fruit
                        ? `${p.borderColor} ${p.bgColor} ${p.textColor}`
                        : 'border-gray-100 text-gray-600 hover:border-orange-200'
                    }`}
                  >
                    {p.fruit}
                  </button>
                ))}
              </div>
              {errors.variant && <p className="text-red-500 text-xs mt-1">{errors.variant}</p>}
            </div>

            {/* Quantity */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <ShoppingCart className="w-4 h-4 text-orange-500" />
                Jumlah (cup)
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => updateField('quantity', Math.max(1, form.quantity - 1))}
                  className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-orange-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-2xl font-bold text-gray-800 w-12 text-center">{form.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateField('quantity', form.quantity + 1)}
                  className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-orange-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>}
            </div>

            {/* Notes */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <MessageSquare className="w-4 h-4 text-gray-400" />
                Catatan Tambahan (opsional)
              </label>
              <textarea
                value={form.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="Misal: kurangi gula, tambah es, dll."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-300 bg-gray-50/50 transition-all duration-200 focus:outline-none focus:ring-0 resize-none"
              />
            </div>
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-green-200/50 hover:shadow-xl hover:shadow-green-300/50 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <Send className="w-5 h-5" />
            Kirim Pesanan via WhatsApp
          </motion.button>

          <p className="mt-4 text-center text-xs text-gray-400">
            Pesanan akan dikirim langsung ke WhatsApp BNS Smoothies
          </p>
        </motion.form>
      </div>
    </section>
  );
}
