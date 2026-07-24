import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Search, 
  ShoppingBag, 
  UserPlus, 
  PhoneCall, 
  Building2,
  Sparkles
} from 'lucide-react';
import { koperasiData } from '../data/koperasiData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenSearch: () => void;
  onOpenRegisterModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenSearch,
  onOpenRegisterModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section highlight
      const sections = [
        'beranda',
        'profil',
        'potensi',
        'produk',
        'artikel',
        'promo',
        'galeri',
        'faq',
        'kontak'
      ];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda', id: 'beranda' },
    { name: 'Profil', href: '#profil', id: 'profil' },
    { name: 'Potensi Desa', href: '#potensi', id: 'potensi' },
    { name: 'Produk', href: '#produk', id: 'produk' },
    { name: 'Artikel', href: '#artikel', id: 'artikel' },
    { name: 'Promo', href: '#promo', id: 'promo' },
    { name: 'Galeri', href: '#galeri', id: 'galeri' },
    { name: 'FAQ', href: '#faq', id: 'faq' },
    { name: 'Kontak', href: '#kontak', id: 'kontak' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="top-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md py-3 border-b border-gray-100 dark:border-slate-800'
          : 'bg-gradient-to-b from-black/60 to-transparent text-white py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#beranda');
            }}
            className="flex items-center gap-3 group focus:outline-none"
          >
            {/* Merah Putih Badge Emblem */}
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#C62828] to-[#EF5350] p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[10px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-[#C62828]"></div>
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-white"></div>
                <Building2 className="w-5 h-5 text-gray-900 dark:text-gray-100 relative z-10 drop-shadow-sm" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className={`font-extrabold text-base sm:text-lg leading-tight tracking-tight ${
                  isScrolled ? 'text-gray-900 dark:text-white' : 'text-white'
                }`}>
                  KDMP <span className="text-[#C62828]">Manonjaya</span>
                </span>
                <span className="bg-[#C62828] text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Desa
                </span>
              </div>
              <p className={`text-[11px] font-medium leading-none ${
                isScrolled ? 'text-gray-500 dark:text-gray-400' : 'text-gray-200'
              }`}>
                Kec. Manonjaya, Tasikmalaya
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#C62828] text-white shadow-sm'
                      : isScrolled
                      ? 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons & Quick Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              aria-label="Cari Produk & Artikel"
              className={`p-2 rounded-lg transition-colors ${
                isScrolled
                  ? 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark Mode"
              className={`p-2 rounded-lg transition-colors ${
                isScrolled
                  ? 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* CTA Join Member Button */}
            <button
              onClick={onOpenRegisterModal}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#C62828] hover:bg-[#B71C1C] text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <UserPlus className="w-4 h-4" />
              <span>Daftar Anggota</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu Navigasi"
              className={`lg:hidden p-2 rounded-lg ${
                isScrolled
                  ? 'text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-slate-800'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 shadow-xl px-4 pt-3 pb-6 space-y-2 mt-3 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-gray-100 dark:border-slate-800">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeSection === link.id
                    ? 'bg-[#C62828] text-white font-semibold'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegisterModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#C62828] text-white py-2.5 rounded-lg text-sm font-semibold shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              <span>Daftar Anggota Koperasi</span>
            </button>

            <a
              href={`https://wa.me/${koperasiData.teleponWA}?text=Halo%20Admin%20Koperasi%20Desa%20Merah%20Putih%20Manonjaya%2C%20saya%20ingin%20bertanya.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 border border-emerald-600 text-emerald-600 dark:text-emerald-400 py-2.5 rounded-lg text-sm font-medium hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Hubungi WA Admin</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
