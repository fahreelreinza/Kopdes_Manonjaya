import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Calendar, 
  Eye, 
  X, 
  Filter 
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';
import { GaleriItem } from '../types';

export const GaleriSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [lightboxItem, setLightboxItem] = useState<GaleriItem | null>(null);

  const categories = [
    'Semua',
    'Kegiatan',
    'Pelatihan',
    'Produk',
    'Panen',
    'RAT',
    'UMKM'
  ];

  const filteredGallery = selectedCategory === 'Semua'
    ? koperasiData.galeri
    : koperasiData.galeri.filter((g) => g.kategori === selectedCategory);

  return (
    <section id="galeri" className="py-20 bg-gray-50 dark:bg-slate-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Dokumentasi Visual</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Galeri Kegiatan Koperasi
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Kumpulan momen kebersamaan, Rapat Anggota Tahunan, panen raya salak, bazar UMKM, dan pelatihan pemberdayaan masyarakat.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#C62828] text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-slate-700 bg-slate-900"
            >
              <img
                src={item.foto}
                alt={item.judul}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-md bg-[#C62828] text-white text-[11px] font-bold shadow">
                  {item.kategori}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex items-center gap-1.5 text-[11px] text-gray-300 mb-1">
                  <Calendar className="w-3 h-3 text-amber-400" />
                  <span>{item.tanggal}</span>
                </div>
                <h3 className="text-base font-bold line-clamp-1 leading-snug">
                  {item.judul}
                </h3>
                <p className="text-xs text-gray-300 line-clamp-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.deskripsi}
                </p>
              </div>

              <div className="absolute top-3 right-3 p-2 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Preview Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full border border-gray-200 dark:border-slate-700 shadow-2xl p-6 relative">
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden mb-4 bg-slate-950">
              <img
                src={lightboxItem.foto}
                alt={lightboxItem.judul}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span className="px-2.5 py-1 rounded bg-red-100 dark:bg-red-950 text-[#C62828] font-bold">
                  {lightboxItem.kategori}
                </span>
                <span>{lightboxItem.tanggal}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {lightboxItem.judul}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {lightboxItem.deskripsi}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
