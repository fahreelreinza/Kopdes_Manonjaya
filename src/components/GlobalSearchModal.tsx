import React, { useState } from 'react';
import { 
  Search, 
  X, 
  ShoppingBag, 
  Newspaper, 
  Sprout, 
  HelpCircle, 
  ChevronRight 
} from 'lucide-react';
import { koperasiData, formatRupiah } from '../data/koperasiData';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredProducts = query
    ? koperasiData.produk.filter(p => p.nama.toLowerCase().includes(query.toLowerCase()) || p.deskripsi.toLowerCase().includes(query.toLowerCase()))
    : [];

  const filteredArticles = query
    ? koperasiData.artikel.filter(a => a.judul.toLowerCase().includes(query.toLowerCase()) || a.ringkasan.toLowerCase().includes(query.toLowerCase()))
    : [];

  const filteredPotensi = query
    ? koperasiData.potensiDesa.filter(p => p.judul.toLowerCase().includes(query.toLowerCase()) || p.deskripsiSingkat.toLowerCase().includes(query.toLowerCase()))
    : [];

  const filteredFaq = query
    ? koperasiData.faq.filter(f => f.pertanyaan.toLowerCase().includes(query.toLowerCase()) || f.jawaban.toLowerCase().includes(query.toLowerCase()))
    : [];

  const totalResults = filteredProducts.length + filteredArticles.length + filteredPotensi.length + filteredFaq.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full border border-gray-200 dark:border-slate-700 shadow-2xl p-6 relative overflow-hidden max-h-[80vh] flex flex-col">
        
        {/* Header Search Input */}
        <div className="relative mb-4">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari produk, artikel, potensi desa, atau FAQ..."
            className="w-full pl-10 pr-10 py-3 rounded-2xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C62828]"
          />
          <button
            onClick={onClose}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-1">
          {!query ? (
            <div className="text-center py-12 text-gray-400 text-xs">
              Ketikkan kata kunci untuk mencari di seluruh database Koperasi Desa Merah Putih Manonjaya.
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-12 text-gray-500 text-sm">
              Tidak ada hasil yang cocok dengan "{query}".
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Products */}
              {filteredProducts.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#C62828] uppercase tracking-wider mb-2">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Produk ({filteredProducts.length})</span>
                  </div>
                  <div className="space-y-2">
                    {filteredProducts.map(p => (
                      <a
                        key={p.id}
                        href="#produk"
                        onClick={onClose}
                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-slate-700 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">{p.nama}</div>
                          <div className="text-xs text-[#C62828] font-bold">{formatRupiah(p.harga)}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Potensi Desa */}
              {filteredPotensi.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
                    <Sprout className="w-4 h-4" />
                    <span>Potensi Desa ({filteredPotensi.length})</span>
                  </div>
                  <div className="space-y-2">
                    {filteredPotensi.map(p => (
                      <a
                        key={p.id}
                        href="#potensi"
                        onClick={onClose}
                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">{p.judul}</div>
                          <div className="text-xs text-gray-500">{p.kategori} • {p.lokasi}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Articles */}
              {filteredArticles.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                    <Newspaper className="w-4 h-4" />
                    <span>Artikel & Berita ({filteredArticles.length})</span>
                  </div>
                  <div className="space-y-2">
                    {filteredArticles.map(a => (
                      <a
                        key={a.id}
                        href="#artikel"
                        onClick={onClose}
                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">{a.judul}</div>
                          <div className="text-xs text-gray-500">{a.tanggal}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs */}
              {filteredFaq.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-purple-600 uppercase tracking-wider mb-2">
                    <HelpCircle className="w-4 h-4" />
                    <span>FAQ ({filteredFaq.length})</span>
                  </div>
                  <div className="space-y-2">
                    {filteredFaq.map(f => (
                      <a
                        key={f.id}
                        href="#faq"
                        onClick={onClose}
                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-slate-700 transition-colors"
                      >
                        <div className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                          {f.pertanyaan}
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
