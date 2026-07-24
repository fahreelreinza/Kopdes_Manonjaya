import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Facebook, 
  Instagram, 
  Youtube, 
  MessageCircle,
  Building2
} from 'lucide-react';
import { koperasiData, generateWhatsAppLink } from '../data/koperasiData';

export const KontakSection: React.FC = () => {
  const [formData, setFormData] = useState({
    nama: '',
    telepon: '',
    kategori: 'Informasi Umum',
    pesan: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.pesan) return;

    const message = `Halo Admin Koperasi Desa Merah Putih Manonjaya,\n\n*Nama:* ${formData.nama}\n*No. HP/WA:* ${formData.telepon}\n*Topik:* ${formData.kategori}\n\n*Pesan:*\n${formData.pesan}`;
    
    window.open(generateWhatsAppLink(koperasiData.teleponWA, message), '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="kontak" className="py-20 bg-gray-50 dark:bg-slate-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-[#C62828] text-xs font-semibold uppercase tracking-wider mb-3">
            <Phone className="w-3.5 h-3.5" />
            <span>Pusat Layanan & Kontak</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Hubungi Koperasi Merah Putih Manonjaya
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Kami siap melayani kebutuhan informasi keanggotaan, pemesanan produk UMKM, kemitraan investor, dan permodalan usaha desa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Contact Info & Operational Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg space-y-6">
              <h3 className="text-xl font-extrabold text-gray-900 dark:text-white pb-4 border-b border-gray-100 dark:border-slate-700 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#C62828]" />
                <span>Informasi Kantor Operasional</span>
              </h3>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950 text-[#C62828] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Alamat Lengkap</h4>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mt-0.5">
                    {koperasiData.alamatLengkap}
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">WhatsApp & Telepon Admin</h4>
                  <a
                    href={`https://wa.me/${koperasiData.teleponWA}?text=Halo%20Admin%20Koperasi%20Desa%20Merah%20Putih%20Manonjaya.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#C62828] dark:text-rose-400 hover:underline block mt-0.5"
                  >
                    +62 812-3456-7890
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Resmi</h4>
                  <a
                    href={`mailto:${koperasiData.email}`}
                    className="text-sm font-semibold text-gray-800 dark:text-gray-100 hover:underline block mt-0.5"
                  >
                    {koperasiData.email}
                  </a>
                </div>
              </div>

              {/* Operational Hours */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Jam Operasional Pelayanan</h4>
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mt-0.5">
                    {koperasiData.jamOperasional}
                  </p>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-gray-100 dark:border-slate-700">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Media Sosial Resmi</h4>
                <div className="flex items-center gap-3">
                  <a
                    href={koperasiData.sosialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-gray-100 dark:bg-slate-700 text-blue-600 hover:scale-110 transition-transform"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href={koperasiData.sosialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-gray-100 dark:bg-slate-700 text-rose-600 hover:scale-110 transition-transform"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={koperasiData.sosialMedia.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-gray-100 dark:bg-slate-700 text-red-600 hover:scale-110 transition-transform"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a
                    href={koperasiData.sosialMedia.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-gray-100 dark:bg-slate-700 text-slate-900 dark:text-white hover:scale-110 transition-transform font-bold text-xs"
                    aria-label="TikTok"
                  >
                    TikTok
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right: Interactive Message Form & Google Maps */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Direct Message Form */}
            <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg">
              <h3 className="text-xl font-extrabold text-gray-900 dark:text-white mb-2">
                Kirim Pesan Langsung Ke Admin
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-6">
                Isi formulir di bawah ini untuk terhubung langsung via WhatsApp Koperasi.
              </p>

              {submitted && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Pesan berhasil disiapkan! Buka WhatsApp untuk mengirimkan langsung.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nama}
                      onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                      placeholder="Masukkan nama Anda"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Nomor WA/HP
                    </label>
                    <input
                      type="tel"
                      value={formData.telepon}
                      onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                      placeholder="0812xxxx"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Topik Pertanyaan / Keperluan
                  </label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                  >
                    <option value="Informasi Keanggotaan">Informasi Keanggotaan Koperasi</option>
                    <option value="Pemesanan Produk & Salak">Pemesanan Produk & Salak Manonjaya</option>
                    <option value="Permodalan & Pinjaman UMKM">Permodalan & Pinjaman UMKM</option>
                    <option value="Kemitraan & Investor">Kemitraan & Investor Desa</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Isi Pesan *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.pesan}
                    onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                    placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#C62828] hover:bg-[#B71C1C] text-white py-3.5 rounded-xl font-extrabold shadow-md hover:shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan via WhatsApp</span>
                </button>
              </form>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-lg h-64 relative">
              <iframe
                title="Peta Lokasi Desa Manonjaya Tasikmalaya"
                src={koperasiData.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
