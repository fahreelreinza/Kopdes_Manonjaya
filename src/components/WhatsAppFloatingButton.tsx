import React, { useState } from 'react';
import { MessageCircle, X, Send, ChevronRight, PhoneCall } from 'lucide-react';
import { koperasiData, generateWhatsAppLink } from '../data/koperasiData';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const quickTopics = [
    {
      title: 'Daftar Anggota Koperasi',
      message: 'Halo Admin Koperasi, saya berminat mendaftar sebagai anggota baru Koperasi Desa Merah Putih Manonjaya.',
    },
    {
      title: 'Pesan Salak Manonjaya & Sembako',
      message: 'Halo Admin, saya ingin memesan Salak Manonjaya / Paket Sembako Murah.',
    },
    {
      title: 'Pengajuan Modal Usaha UMKM',
      message: 'Halo Admin Koperasi, saya ingin berkonsultasi mengenai pengajuan modal usaha/pinjaman gotong royong.',
    },
    {
      title: 'Informasi Umum & Lokasi',
      message: 'Halo Admin, saya ingin bertanya seputar jam operasional dan lokasi Koperasi Desa Merah Putih.',
    },
  ];

  const handleOpenWA = (msg: string) => {
    window.open(generateWhatsAppLink(koperasiData.teleponWA, msg), '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Quick Chat Popup */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-slate-700 overflow-hidden animate-fadeIn">
          
          {/* Header */}
          <div className="bg-[#C62828] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white text-[#C62828] flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold leading-none">Layanan WhatsApp Admin</h4>
                <p className="text-[11px] text-red-100 mt-0.5">Koperasi Desa Merah Putih</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/20 text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Choice List */}
          <div className="p-4 space-y-2 max-h-80 overflow-y-auto">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">
              Pilih bantuan langsung:
            </p>
            {quickTopics.map((topic, idx) => (
              <button
                key={idx}
                onClick={() => handleOpenWA(topic.message)}
                className="w-full text-left p-3 rounded-xl bg-gray-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 text-gray-800 dark:text-gray-200 text-xs font-semibold flex items-center justify-between transition-colors group"
              >
                <span>{topic.title}</span>
                <ChevronRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>

          <div className="p-3 bg-gray-50 dark:bg-slate-800/80 border-t border-gray-100 dark:border-slate-800 text-center text-[10px] text-gray-400">
            Respon cepat setiap jam kerja operasional desa.
          </div>

        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chat WhatsApp Admin"
        className="group relative flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition-all transform hover:scale-105 active:scale-95"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-100"></span>
        </span>
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline font-bold text-xs">Chat WA Admin</span>
      </button>

    </div>
  );
};
