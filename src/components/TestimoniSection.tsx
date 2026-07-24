import React, { useState } from 'react';
import { 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';

export const TestimoniSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = koperasiData.testimoni;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/60 text-[#C62828] dark:text-rose-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Suara Anggota & Mitra</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Testimoni Masyarakat Desa Manonjaya
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Dengar langsung dampak nyata kehadiran Koperasi Desa Merah Putih terhadap kehidupan petani, pengusaha UMKM, dan warga setempat.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-gray-50 dark:bg-slate-800/90 rounded-3xl p-8 sm:p-12 border border-gray-200 dark:border-slate-700 shadow-xl relative overflow-hidden">
            
            <Quote className="w-20 h-20 text-[#C62828]/10 dark:text-white/5 absolute top-6 right-6 pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
              
              {/* Member Photo */}
              <div className="relative shrink-0">
                <img
                  src={testimonials[currentIndex].foto}
                  alt={testimonials[currentIndex].nama}
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-white dark:border-slate-700 shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 bg-[#C62828] text-white p-1 rounded-full shadow">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              {/* Quote Content */}
              <div className="flex-1 text-center sm:text-left space-y-4">
                
                {/* Rating */}
                <div className="flex items-center justify-center sm:justify-start gap-1">
                  {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-700 dark:text-gray-200 text-base sm:text-lg italic leading-relaxed">
                  "{testimonials[currentIndex].isiText}"
                </p>

                {/* Author Info */}
                <div>
                  <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
                    {testimonials[currentIndex].nama}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C62828] dark:text-rose-400 font-medium">
                    {testimonials[currentIndex].profesi}
                  </p>
                </div>

              </div>

            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between pt-8 mt-8 border-t border-gray-200 dark:border-slate-700">
              
              <div className="flex items-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      currentIndex === idx
                        ? 'w-8 bg-[#C62828]'
                        : 'w-2.5 bg-gray-300 dark:bg-slate-700'
                    }`}
                    aria-label={`Testimoni ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  aria-label="Testimoni Sebelumnya"
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-200 hover:bg-[#C62828] hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Testimoni Selanjutnya"
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-200 hover:bg-[#C62828] hover:text-white transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
