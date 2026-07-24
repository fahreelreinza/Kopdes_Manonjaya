import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Star, 
  MessageCircle, 
  CheckCircle2, 
  X, 
  Tag, 
  Info,
  ChevronRight,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { koperasiData, formatRupiah, generateWhatsAppLink } from '../data/koperasiData';
import { Produk } from '../types';

export const ProdukSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Produk | null>(null);

  const categories = [
    'Semua',
    'Sembako',
    'Pertanian',
    'Kerajinan',
    'Kuliner',
    'Jasa',
    'Lainnya'
  ];

  const filteredProducts = koperasiData.produk.filter((p) => {
    const matchesCategory = selectedCategory === 'Semua' || p.kategori === selectedCategory;
    const matchesSearch = p.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.deskripsi.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStockBadgeColor = (stok: string) => {
    switch (stok) {
      case 'Tersedia':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300';
      case 'Terbatas':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300';
      case 'Habis':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleWhatsAppOrder = (produk: Produk) => {
    const message = `Halo Admin Koperasi Desa Merah Putih Manonjaya, saya ingin memesan:\n\n*Produk:* ${produk.nama}\n*Kategori:* ${produk.kategori}\n*Harga:* ${formatRupiah(produk.harga)}\n\nMohon info ketersediaan stok dan prosedur pengiriman. Terima kasih!`;
    window.open(generateWhatsAppLink(koperasiData.teleponWA, message), '_blank');
  };

  return (
    <section id="produk" className="py-20 bg-gray-50 dark:bg-slate-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-[#C62828] dark:text-red-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Etalase Digital Koperasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Produk & Layanan Unggulan Koperasi
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Dapatkan komoditas Salak Manonjaya super, beras organik, bahan pokok terjangkau, serta hasil kerajinan tangan bermutu tinggi langsung dari warga desa.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-2xl shadow-md border border-gray-200 dark:border-slate-700 mb-10 space-y-4">
          
          {/* Search Input */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk (contoh: Salak, Beras, Minyak, Batik)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C62828]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap pt-2 border-t border-gray-100 dark:border-slate-700">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#C62828] text-white shadow-md'
                    : 'bg-gray-100 dark:bg-slate-700/60 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700">
            <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              Produk Tidak Ditemukan
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Coba kata kunci lain atau pilih kategori produk yang berbeda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-slate-900">
                  <img
                    src={p.foto}
                    alt={p.nama}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Category & Stock Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    <span className="px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold">
                      {p.kategori}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border shadow-sm ${getStockBadgeColor(p.stok)}`}>
                      Stok {p.stok}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Rating & Sales */}
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
                      <div className="flex items-center gap-1 text-amber-500 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{p.rating}</span>
                      </div>
                      <span>Terjual {p.terjual}+ porsi/unit</span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
                      {p.nama}
                    </h3>

                    <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
                      {p.deskripsi}
                    </p>
                  </div>

                  <div>
                    <div className="text-xl font-extrabold text-[#C62828] dark:text-rose-400 mb-4">
                      {formatRupiah(p.harga)}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setSelectedProduct(p)}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-800 dark:text-white py-2.5 rounded-xl text-xs font-semibold transition-colors"
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>Lihat Detail</span>
                      </button>

                      <button
                        onClick={() => handleWhatsAppOrder(p)}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-semibold shadow-md transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Pesan WA</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-slate-700 shadow-2xl p-6 sm:p-8 relative">
            
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-6">
              <div className="relative h-60 rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src={selectedProduct.foto}
                  alt={selectedProduct.nama}
                  className="w-full h-full object-cover"
                />
                <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold border shadow-md ${getStockBadgeColor(selectedProduct.stok)}`}>
                  Stok {selectedProduct.stok}
                </span>
              </div>

              <div className="space-y-3">
                <span className="px-2.5 py-1 rounded-md bg-red-100 dark:bg-red-950 text-[#C62828] dark:text-red-300 text-xs font-bold">
                  {selectedProduct.kategori}
                </span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedProduct.nama}
                </h3>
                <div className="text-2xl font-black text-[#C62828] dark:text-rose-400">
                  {formatRupiah(selectedProduct.harga)}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1 text-amber-500 font-semibold">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{selectedProduct.rating} / 5.0</span>
                  </div>
                  <span>•</span>
                  <span>Terjual {selectedProduct.terjual}+ unit</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                Deskripsi Produk
              </h4>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-slate-800 p-4 rounded-xl">
                {selectedProduct.deskripsi}
              </p>

              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 flex items-center gap-3 text-xs text-emerald-800 dark:text-emerald-300">
                <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600" />
                <span>
                  Produk resmi terverifikasi unit usaha Koperasi Desa Merah Putih Manonjaya.
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200 dark:border-slate-800">
              <button
                onClick={() => handleWhatsAppOrder(selectedProduct)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Pesan Sekarang via WA Admin</span>
              </button>

              <button
                onClick={() => setSelectedProduct(null)}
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
