import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Profil } from './components/Profil';
import { PotensiDesaSection } from './components/PotensiDesaSection';
import { ProdukSection } from './components/ProdukSection';
import { ArtikelSection } from './components/ArtikelSection';
import { PromoSection } from './components/PromoSection';
import { TestimoniSection } from './components/TestimoniSection';
import { GaleriSection } from './components/GaleriSection';
import { FAQSection } from './components/FAQSection';
import { KontakSection } from './components/KontakSection';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { MemberRegistrationModal } from './components/MemberRegistrationModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [registerModalOpen, setRegisterModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-gray-100 font-sans transition-colors duration-300">
      
      {/* Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenRegisterModal={() => setRegisterModalOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* 1. Hero */}
        <Hero onOpenRegisterModal={() => setRegisterModalOpen(true)} />

        {/* 2. Profil / Tentang Koperasi */}
        <Profil />

        {/* 3. Potensi Desa */}
        <PotensiDesaSection />

        {/* 4. Produk Koperasi */}
        <ProdukSection />

        {/* 5. Artikel / Kabar Desa */}
        <ArtikelSection />

        {/* 6. Promo & Diskon */}
        <PromoSection />

        {/* 7. Testimoni Anggota */}
        <TestimoniSection />

        {/* 8. Galeri */}
        <GaleriSection />

        {/* 9. FAQ */}
        <FAQSection />

        {/* 10. Kontak & Peta */}
        <KontakSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />

      {/* Member Registration Modal */}
      <MemberRegistrationModal
        isOpen={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
      />

      {/* Floating WhatsApp Quick Chat Button */}
      <WhatsAppFloatingButton />

    </div>
  );
}
