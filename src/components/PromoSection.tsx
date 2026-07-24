import React, { useState, useEffect } from 'react';
import { 
  Percent, 
  Clock, 
  Calendar, 
  Sparkles, 
  Gift, 
  Copy, 
  Check, 
  MessageCircle, 
  ShieldAlert,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { koperasiData, generateWhatsAppLink } from '../data/koperasiData';
import { Promo } from '../types';

export const PromoSection: React.FC = () => {
  const [activePromoIndex, setActivePromoIndex] = useState<number>(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const currentPromo = koperasiData.promo[activePromoIndex] || koperasiData.promo[0];

  // Live Countdown Timer logic
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(currentPromo.targetEndDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [currentPromo]);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleClaimPromo = (promo: Promo) => {
    const message = `Halo Admin Koperasi Merah Putih Manonjaya, saya ingin mengklaim *${promo.judul}* dengan Kode Promo: *${promo.kodePromo || 'PROMO'}*. Mohon diproses. Terima kasih!`;
    window.open(generateWhatsAppLink(koperasiData.teleponWA, message), '_blank');
  };

  return (
    <section id="promo" className="py-20 bg-gradient-to-b from-gray-50 to-red-50/30 dark:from-slate-900/80 dark:to-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Percent className="w-3.5 h-3.5 text-amber-600" />
            <span>Penawaran Spesial Koperasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Promo & Diskon Khusus Anggota
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Nikmati berbagai penawaran hemat sembako murah, paket pupuk berkualifikasi, dan pendaftaran gratis anggota koperasi bulan ini.
          </p>
        </div>

        {/* Promo Showcase Container */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-2xl overflow-hidden max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: Banner Image & Badges */}
            <div className="lg:col-span-5 relative min-h-[280px] bg-slate-900">
              <img
                src={currentPromo.banner}
                alt={currentPromo.judul}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-[#C62828] text-white text-xs font-bold shadow-lg flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" />
                  <span>Promo Berlangsung</span>
                </span>
              </div>

              {/* Promo Code Badge */}
              {currentPromo.kodePromo && (
                <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 text-white flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-amber-300 font-bold">Kode Voucher</div>
                    <div className="text-sm font-mono font-extrabold tracking-widest">{currentPromo.kodePromo}</div>
                  </div>
                  <button
                    onClick={() => handleCopyCode(currentPromo.kodePromo!)}
                    className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    {copiedCode === currentPromo.kodePromo ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Right: Content, Countdown & Claim Action */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                {/* Period & Countdown */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400 mb-4 pb-4 border-b border-gray-100 dark:border-slate-700">
                  <div className="flex items-center gap-1.5 text-gray-700 dark:text-gray-300 font-semibold">
                    <Calendar className="w-4 h-4 text-[#C62828]" />
                    <span>{currentPromo.periode}</span>
                  </div>

                  {/* Countdown Box */}
                  <div className="flex items-center gap-1.5 font-mono">
                    <Clock className="w-4 h-4 text-amber-500 animate-spin" />
                    <span className="text-[11px] font-semibold text-gray-400">Sisa Waktu:</span>
                    <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-950/80 text-[#C62828] font-bold text-xs">
                      {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-3 leading-snug">
                  {currentPromo.judul}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {currentPromo.deskripsi}
                </p>

                {/* Terms */}
                <div className="mb-6 bg-gray-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-gray-200 dark:border-slate-700">
                  <h4 className="text-xs font-bold text-gray-800 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                    <span>Syarat & Ketentuan:</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300">
                    {currentPromo.syarat.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#C62828] font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Claim Button & Controls */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-slate-700">
                
                <div className="flex items-center gap-2">
                  {koperasiData.promo.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePromoIndex(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        activePromoIndex === idx
                          ? 'w-8 bg-[#C62828]'
                          : 'w-2.5 bg-gray-300 dark:bg-slate-700'
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => handleClaimPromo(currentPromo)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C62828] hover:bg-[#B71C1C] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg transition-transform transform active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Dapatkan Promo via WA</span>
                </button>

              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
