import React, { useState } from 'react';
import { 
  Newspaper, 
  Calendar, 
  User, 
  Tag, 
  ArrowRight, 
  X, 
  Share2, 
  MessageCircle, 
  Facebook, 
  Twitter, 
  Copy,
  Check
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';
import { Artikel } from '../types';

export const ArtikelSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Artikel | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);

  const itemsPerPage = 3;
  const totalPages = Math.ceil(koperasiData.artikel.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentArticles = koperasiData.artikel.slice(startIndex, startIndex + itemsPerPage);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="artikel" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Kabar & Informasi Desa</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Artikel & Kegiatan Terbaru Koperasi
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Simak perkembangan Rapat Anggota Tahunan (RAT), cerita sukses panen raya salak, pelatihan digital UMKM, dan pengumuman resmi.
          </p>
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {currentArticles.map((art) => (
            <div
              key={art.id}
              className="bg-gray-50 dark:bg-slate-800/80 rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={art.thumbnail}
                  alt={art.judul}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-md bg-[#C62828] text-white text-xs font-bold shadow-md">
                  {art.kategori}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      <span>{art.tanggal}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-gray-400" />
                      <span>{art.penulis}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 leading-snug group-hover:text-[#C62828] transition-colors">
                    {art.judul}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-6">
                    {art.ringkasan}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedArticle(art)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-700 hover:bg-[#C62828] hover:text-white border border-gray-300 dark:border-slate-600 text-gray-800 dark:text-white py-2.5 rounded-xl text-xs font-semibold transition-colors"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Control */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-slate-800 disabled:opacity-40 text-xs font-bold text-gray-700 dark:text-gray-300"
            >
              Sebelumnya
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                    currentPage === i + 1
                      ? 'bg-[#C62828] text-white shadow-md'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-slate-800 disabled:opacity-40 text-xs font-bold text-gray-700 dark:text-gray-300"
            >
              Selanjutnya
            </button>
          </div>
        )}

      </div>

      {/* Full Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-slate-700 shadow-2xl p-6 sm:p-8 relative">
            
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
              <img
                src={selectedArticle.thumbnail}
                alt={selectedArticle.judul}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#C62828] text-white text-xs font-bold shadow-md">
                {selectedArticle.kategori}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>{selectedArticle.tanggal}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <User className="w-4 h-4 text-gray-400" />
                <span>Penulis: {selectedArticle.penulis}</span>
              </span>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 leading-snug">
              {selectedArticle.judul}
            </h3>

            <div className="text-gray-700 dark:text-gray-300 text-base leading-relaxed space-y-4 mb-6">
              <p>{selectedArticle.kontenLengkap}</p>
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 flex-wrap mb-6 pt-4 border-t border-gray-100 dark:border-slate-800">
              <Tag className="w-4 h-4 text-gray-400" />
              {selectedArticle.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 text-xs font-medium"
                >
                  #{t}
                </span>
              ))}
            </div>

            {/* Share & Close Buttons */}
            <div className="pt-4 border-t border-gray-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <Share2 className="w-4 h-4 text-[#C62828]" />
                <span className="font-semibold">Bagikan Artikel:</span>
                
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(selectedArticle.judul + ' ' + window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 hover:bg-emerald-200"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>

                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-200 text-xs font-semibold hover:bg-gray-200"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin' : 'Salin Link'}</span>
                </button>
              </div>

              <button
                onClick={() => setSelectedArticle(null)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors text-xs"
              >
                Tutup Artikel
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
