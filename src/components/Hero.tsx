import React from 'react';
import { 
  Users, 
  ShoppingBag, 
  Store, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';

interface HeroProps {
  onOpenRegisterModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRegisterModal }) => {
  const stats = [
    {
      id: 'stat-anggota',
      label: 'Anggota Terdaftar',
      value: `${koperasiData.statistik.jumlahAnggota}+`,
      icon: Users,
      color: 'from-red-500 to-rose-600',
    },
    {
      id: 'stat-produk',
      label: 'Produk Unggulan',
      value: `${koperasiData.statistik.produkUnggulan}+`,
      icon: ShoppingBag,
      color: 'from-amber-500 to-orange-600',
    },
    {
      id: 'stat-umkm',
      label: 'UMKM Mitra Desa',
      value: `${koperasiData.statistik.umkmMitra}+`,
      icon: Store,
      color: 'from-emerald-500 to-teal-600',
    },
    {
      id: 'stat-program',
      label: 'Program Aktif',
      value: `${koperasiData.statistik.programAktif}+`,
      icon: Award,
      color: 'from-blue-500 to-indigo-600',
    },
  ];

  const scrollToProducts = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('produk');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="beranda" className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-slate-900 text-white">
      {/* Background Image with Dark Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1920&q=80"
          alt="Lanskap Desa Manonjaya Tasikmalaya"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 transition-transform duration-10000 ease-linear transform animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-slate-900/60" />
        <div className="absolute inset-0 bg-radial-vignette opacity-50 pointer-events-none" />
      </div>

      {/* Decorative Floating Badges / Glow */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#C62828]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-10 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto pt-8">
        <div className="max-w-3xl">
          
          {/* Location & Official Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-medium mb-6 shadow-inner text-amber-300">
            <MapPin className="w-4 h-4 text-[#C62828] animate-bounce" />
            <span>Desa Manonjaya, Kec. Manonjaya, Kab. Tasikmalaya, Jawa Barat</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight sm:leading-none mb-6">
            Koperasi Desa <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-300 to-amber-200">
              Merah Putih Manonjaya
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-xl text-gray-200 font-normal leading-relaxed mb-8 max-w-2xl">
            Membangun Ekonomi Desa Bersama, Mewujudkan Kesejahteraan Anggota. Wadah resmi pemberdayaan komoditas <span className="text-amber-300 font-semibold">Salak Manonjaya</span>, produk UMKM, dan permodalan gotong royong warga desa.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            <button
              onClick={onOpenRegisterModal}
              className="inline-flex items-center justify-center gap-2.5 bg-[#C62828] hover:bg-[#B71C1C] text-white px-7 py-3.5 rounded-xl text-base font-semibold shadow-xl shadow-red-900/40 hover:shadow-2xl transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Gabung Menjadi Anggota</span>
            </button>

            <a
              href="#produk"
              onClick={scrollToProducts}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-7 py-3.5 rounded-xl text-base font-semibold transition-all hover:border-white/50"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Lihat Produk Koperasi</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Quick Trust Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-gray-300 pt-2 border-t border-white/10">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Lembaga Resmi Berbadan Hukum</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Transparan & Bagi Hasil SHU</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Pemberdayaan UMKM Desa</span>
            </div>
          </div>

        </div>
      </div>

      {/* Statistics Section Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-6 rounded-2xl bg-white/10 dark:bg-slate-900/80 backdrop-blur-xl border border-white/15 shadow-2xl">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex items-center gap-3.5 p-3 sm:p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div className={`p-3 rounded-xl bg-gradient-to-tr ${stat.color} text-white shadow-md`}>
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-300 font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Down Indicator */}
      <div className="relative z-10 flex justify-center mt-6">
        <a
          href="#profil"
          aria-label="Scroll Down to Profil"
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all animate-bounce"
        >
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
