import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  MessageSquare, 
  Sparkles 
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq1');
  const [faqSearch, setFaqSearch] = useState<string>('');
  const [selectedFaqCat, setSelectedFaqCat] = useState<string>('Semua');

  const faqCategories = ['Semua', 'Umum', 'Keanggotaan', 'Pinjaman & Modal', 'Produk & UMKM', 'Keuangan', 'Lokasi & Layanan'];

  const filteredFaqs = koperasiData.faq.filter((item) => {
    const matchesCat = selectedFaqCat === 'Semua' || item.kategori === selectedFaqCat;
    const matchesSearch = item.pertanyaan.toLowerCase().includes(faqSearch.toLowerCase()) ||
                          item.jawaban.toLowerCase().includes(faqSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Pusat Bantuan & Pertanyaan Sering Diajukan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            FAQ Koperasi Merah Putih Manonjaya
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Temukan jawaban cepat seputar keanggotaan, simpanan pokok, permodalan usaha, pendaftaran online, dan sistem bagi hasil (SHU).
          </p>
        </div>

        {/* FAQ Search & Category Controls */}
        <div className="bg-gray-50 dark:bg-slate-800/80 p-4 sm:p-6 rounded-2xl border border-gray-200 dark:border-slate-700 mb-10 space-y-4 shadow-sm">
          <div className="relative max-w-md mx-auto">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder="Cari pertanyaan (misal: pendaftaran, SHU, pinjaman)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C62828]"
            />
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap pt-2 border-t border-gray-200 dark:border-slate-700">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFaqCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedFaqCat === cat
                    ? 'bg-[#C62828] text-white shadow-sm'
                    : 'bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-slate-800 rounded-2xl">
              Pertanyaan tidak ditemukan. Coba gunakan kata kunci lain.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-gray-50 dark:bg-slate-800/90 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-gray-900 dark:text-white text-base sm:text-lg focus:outline-none"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#C62828] shrink-0"></span>
                      <span>{faq.pertanyaan}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#C62828]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-gray-700 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-slate-700/60 bg-white/60 dark:bg-slate-900/40">
                      <p>{faq.jawaban}</p>
                      <div className="mt-3 pt-2 flex items-center justify-between text-xs text-gray-400">
                        <span className="italic">Kategori: {faq.kategori}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
};
