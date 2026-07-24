import React, { useState } from 'react';
import { 
  Sprout, 
  Trees, 
  MapPin, 
  ChevronRight, 
  X, 
  ExternalLink,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';
import { PotensiDesa } from '../types';

export const PotensiDesaSection: React.FC = () => {
  const [selectedPotensi, setSelectedPotensi] = useState<PotensiDesa | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');

  const categories = [
    'Semua',
    'Perkebunan',
    'Pertanian',
    'Wisata',
    'UMKM',
    'Kuliner',
    'Peternakan'
  ];

  const filteredPotensi = activeCategory === 'Semua'
    ? koperasiData.potensiDesa
    : koperasiData.potensiDesa.filter(p => p.kategori === activeCategory);

  return (
    <section id="potensi" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sprout className="w-3.5 h-3.5 text-emerald-600" />
            <span>Kekayaan & Komoditas Desa</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Potensi Desa Manonjaya
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Mengenal lebih dekat keberagaman sektor perkebunan Salak Manonjaya, pertanian pangan, cagar budaya, serta kerajinan karya warga desa.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-[#C62828] text-white shadow-md'
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Potensi Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPotensi.map((pot) => (
            <div
              key={pot.id}
              className="bg-gray-50 dark:bg-slate-800/80 rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={pot.foto}
                  alt={pot.judul}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-md">
                    {pot.kategori}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#C62828]" />
                    <span>{pot.lokasi}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
                    {pot.judul}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-6">
                    {pot.deskripsiSingkat}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedPotensi(pot)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-700 hover:bg-[#C62828] hover:text-white border border-gray-300 dark:border-slate-600 text-gray-800 dark:text-white py-2.5 rounded-xl text-sm font-semibold transition-colors"
                >
                  <span>Selengkapnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Potensi Detail Modal */}
      {selectedPotensi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-slate-700 shadow-2xl p-6 sm:p-8 relative">
            
            <button
              onClick={() => setSelectedPotensi(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
              <img
                src={selectedPotensi.foto}
                alt={selectedPotensi.judul}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold">
                {selectedPotensi.kategori}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
              <MapPin className="w-4 h-4 text-[#C62828]" />
              <span>{selectedPotensi.lokasi}</span>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {selectedPotensi.judul}
            </h3>

            <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed mb-6">
              {selectedPotensi.deskripsiLengkap}
            </p>

            <div className="pt-4 border-t border-gray-200 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${koperasiData.teleponWA}?text=Halo%20Admin%20Koperasi%20Desa%20Merah%20Putih%2C%20saya%20tertarik%20dengan%20potensi%20${encodeURIComponent(selectedPotensi.judul)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C62828] text-white py-3 rounded-xl font-semibold hover:bg-[#B71C1C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanya Kemitraan Potensi ini</span>
              </a>

              <button
                onClick={() => setSelectedPotensi(null)}
                className="px-6 py-3 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
