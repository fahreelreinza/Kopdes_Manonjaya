import React, { useState } from 'react';
import { 
  Building2, 
  Target, 
  Compass, 
  Users, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Phone, 
  Award,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';

export const Profil: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sejarah' | 'visi-misi' | 'pengurus'>('sejarah');

  const iconsMap: Record<string, React.ElementType> = {
    Users: Users,
    ShieldCheck: ShieldCheck,
    Zap: Zap,
    TrendingUp: TrendingUp,
  };

  return (
    <section id="profil" className="py-20 bg-gray-50 dark:bg-slate-900/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/50 text-[#C62828] text-xs font-semibold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>Profil Koperasi Resmi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Tentang Koperasi Desa Merah Putih Manonjaya
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Lembaga ekonomi gotong royong terdepan di Desa Manonjaya yang berkomitmen memajukan kesejahteraan anggota dan potensi lokal secara berkelanjutan.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-gray-200/80 dark:bg-slate-800 rounded-xl shadow-inner max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveTab('sejarah')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === 'sejarah'
                  ? 'bg-[#C62828] text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Sejarah & Nilai Koperasi
            </button>
            <button
              onClick={() => setActiveTab('visi-misi')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === 'visi-misi'
                  ? 'bg-[#C62828] text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Visi & Misi Strategis
            </button>
            <button
              onClick={() => setActiveTab('pengurus')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === 'pengurus'
                  ? 'bg-[#C62828] text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Struktur & Pengurus
            </button>
          </div>
        </div>

        {/* TAB 1: SEJARAH & NILAI-NILAI */}
        {activeTab === 'sejarah' && (
          <div className="space-y-16 animate-fadeIn">
            {/* Sejarah Block */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-slate-700">
                  <img
                    src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
                    alt="Kantor & Lingkungan Desa Manonjaya"
                    className="w-full h-[380px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-xs font-semibold text-amber-300 uppercase tracking-widest mb-1">
                      Landasan Gotong Royong
                    </p>
                    <h3 className="text-xl font-bold">
                      Gedung Pusat Operasional Koperasi Manonjaya
                    </h3>
                  </div>
                </div>
                {/* Accent Badge */}
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 hidden sm:flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-950 flex items-center justify-center text-[#C62828]">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">Sejak 2018</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Melayani Warga Manonjaya</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
                  Sejarah Perjalanan Koperasi
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
                  {koperasiData.sejarah}
                </p>
                <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border-l-4 border-[#C62828] shadow-sm">
                  <p className="text-sm italic text-gray-700 dark:text-gray-200">
                    "Koperasi adalah soko guru perekonomian Indonesia. Dengan persatuan warga Manonjaya, potensi buah salak dan usaha lokal mampu menjadi raja di tanah sendiri."
                  </p>
                </div>
              </div>
            </div>

            {/* Nilai-Nilai Koperasi */}
            <div>
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Nilai-Nilai Utama Koperasi
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Prinsip kerja yang menjiwai seluruh kegiatan operasional
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {koperasiData.nilaiNilai.map((item, idx) => {
                  const IconComp = iconsMap[item.ikon] || Sparkles;
                  return (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-md hover:shadow-xl transition-all group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/50 text-[#C62828] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {item.judul}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        {item.deskripsi}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VISI & MISI */}
        {activeTab === 'visi-misi' && (
          <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn">
            {/* Visi */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#C62828] to-rose-800 text-white shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold mb-4 uppercase tracking-wider text-amber-200">
                  <Target className="w-4 h-4" />
                  <span>Visi Utama Koperasi</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                  "{koperasiData.visi}"
                </h3>
              </div>
            </div>

            {/* Misi */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-6 uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                <span>Misi Strategis & Rencana Aksi</span>
              </div>

              <div className="space-y-4">
                {koperasiData.misi.map((misiText, index) => (
                  <div key={index} className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950 text-[#C62828] flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 dark:text-gray-200 text-base leading-relaxed">
                      {misiText}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: STRUKTUR ORGANISASI & PENGURUS */}
        {activeTab === 'pengurus' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Struktur Pengurus & Pengawas Koperasi
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Tim profesional dan berpengalaman yang mengemban amanah mengelola unit usaha Koperasi Desa Merah Putih Manonjaya.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {koperasiData.pengurus.map((p) => (
                <div
                  key={p.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img
                      src={p.foto}
                      alt={p.nama}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="px-3 py-1 rounded-full bg-[#C62828] text-white text-xs font-semibold shadow-md">
                        {p.jabatan}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-1">
                        {p.nama}
                      </h4>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                      {p.deskripsi}
                    </p>

                    {p.telepon && (
                      <a
                        href={`https://wa.me/${p.telepon.replace(/\D/g, '')}?text=Halo%20${encodeURIComponent(p.nama)}%2C%20saya%20ingin%20berkonsultasi%20mengenai%20Koperasi.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#C62828] dark:text-rose-400 hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Kontak Pengurus</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
