import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  ArrowUp, 
  Heart, 
  CheckCircle2, 
  Facebook, 
  Instagram, 
  Youtube 
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-gray-300 pt-16 pb-12 border-t border-slate-800 relative">
      
      {/* Scroll to Top Button */}
      <div className="absolute -top-6 right-8">
        <button
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className="p-3 rounded-full bg-[#C62828] text-white shadow-xl hover:bg-[#B71C1C] transition-all transform hover:-translate-y-1"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C62828] flex items-center justify-center text-white font-black">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-lg text-white tracking-tight">
                  KDMP <span className="text-red-500">Manonjaya</span>
                </span>
                <p className="text-xs text-gray-400">Koperasi Desa Merah Putih</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Lembaga ekonomi gotong royong resmi Desa Manonjaya, Kabupaten Tasikmalaya. Berkomitmen mengembangkan potensi lokal, pemasaran Salak Manonjaya, dan permodalan UMKM.
            </p>

            <div className="text-xs text-amber-300 font-semibold bg-white/5 p-3 rounded-xl border border-white/10 inline-block">
              📍 Desa Manonjaya, Kec. Manonjaya, Kab. Tasikmalaya
            </div>
          </div>

          {/* Quick Menu */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
              Menu Cepat
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#beranda" className="hover:text-red-400 transition-colors">Beranda</a></li>
              <li><a href="#profil" className="hover:text-red-400 transition-colors">Profil Koperasi</a></li>
              <li><a href="#potensi" className="hover:text-red-400 transition-colors">Potensi Desa</a></li>
              <li><a href="#produk" className="hover:text-red-400 transition-colors">Produk & Sembako</a></li>
              <li><a href="#artikel" className="hover:text-red-400 transition-colors">Artikel & RAT</a></li>
              <li><a href="#promo" className="hover:text-red-400 transition-colors">Promo Diskon</a></li>
              <li><a href="#galeri" className="hover:text-red-400 transition-colors">Galeri Foto</a></li>
              <li><a href="#faq" className="hover:text-red-400 transition-colors">Pusat Bantuan FAQ</a></li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
              Kontak & Operasional
            </h4>
            <div className="space-y-2 text-xs text-gray-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{koperasiData.alamatLengkap}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href={`https://wa.me/${koperasiData.teleponWA}`} className="hover:underline text-emerald-400">
                  +62 812-3456-7890
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>{koperasiData.email}</span>
              </p>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
              Newsletter Desa
            </h4>
            <p className="text-xs text-gray-400">
              Dapatkan berita terbaru promo sembako dan jadwal kegiatan koperasi langsung di email Anda.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-950 text-emerald-300 text-xs font-semibold flex items-center gap-2 border border-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Terima kasih! Email Anda telah terdaftar.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Masukkan email Anda"
                  className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
                />
                <button
                  type="submit"
                  className="bg-[#C62828] hover:bg-[#B71C1C] text-white py-2 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Langganan Gratis</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © 2026 Koperasi Desa Merah Putih Desa Manonjaya. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Dikembangkan untuk Kesejahteraan Warga Desa Manonjaya, Tasikmalaya</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
