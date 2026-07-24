import React, { useState } from 'react';
import { 
  UserPlus, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Send, 
  Building2, 
  Sparkles 
} from 'lucide-react';
import { koperasiData, generateWhatsAppLink } from '../data/koperasiData';

interface MemberRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MemberRegistrationModal: React.FC<MemberRegistrationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    nama: '',
    nik: '',
    alamat: '',
    telepon: '',
    pekerjaan: 'Petani Salak / Hortikultura',
    simpananPokok: 'Rp 50.000 (Lunas / Sekali Bayar)',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.telepon) return;

    const message = `Halo Admin Koperasi Desa Merah Putih Manonjaya,\n\nSaya ingin mengajukan pendaftaran sebagai *ANGGOTA BARU KOPERASI*:\n\n*Nama Lengkap:* ${formData.nama}\n*NIK:* ${formData.nik || '-'}\n*Alamat Domisili:* ${formData.alamat}\n*No. WA:* ${formData.telepon}\n*Pekerjaan / Bidang Usaha:* ${formData.pekerjaan}\n*Simpanan Pokok:* ${formData.simpananPokok}\n\nMohon petunjuk verifikasi KTP dan prosedur administrasi selanjutnya. Terima kasih!`;

    window.open(generateWhatsAppLink(koperasiData.teleponWA, message), '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-slate-700 shadow-2xl p-6 sm:p-8 relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-red-100 dark:bg-red-950 text-[#C62828]">
            <UserPlus className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
              Pendaftaran Anggota Koperasi
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Koperasi Desa Merah Putih Desa Manonjaya
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white">
              Pendaftaran Dikirim via WA!
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              Pengajuan Anda telah diteruskan ke Admin Koperasi. Silakan lanjutkan pesan di WhatsApp untuk melengkapi verifikasi KTP.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Nama Lengkap (Sesuai KTP) *
              </label>
              <input
                type="text"
                required
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                placeholder="Contoh: Ahmad Subagja"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-800 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  NIK (No. KTP)
                </label>
                <input
                  type="text"
                  maxLength={16}
                  value={formData.nik}
                  onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                  placeholder="3206xxxxxxxxxxxx"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-800 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.telepon}
                  onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                  placeholder="081234567890"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-800 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Alamat Domisili / Kampung *
              </label>
              <input
                type="text"
                required
                value={formData.alamat}
                onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                placeholder="Kp. Salak, RT 02/05 Desa Manonjaya"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-800 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Pekerjaan / Sektor Usaha
              </label>
              <select
                value={formData.pekerjaan}
                onChange={(e) => setFormData({ ...formData, pekerjaan: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-800 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
              >
                <option value="Petani Salak / Perkebunan">Petani Salak / Perkebunan</option>
                <option value="Petani Padi / Hortikultura">Petani Padi / Hortikultura</option>
                <option value="Pelaku UMKM / Kuliner">Pelaku UMKM / Olahan Kuliner</option>
                <option value="Pengrajin Bambu & Batik">Pengrajin Bambu & Batik</option>
                <option value="Peternak Sapi / Ayam">Peternak Sapi / Ayam</option>
                <option value="Pedagang Pasar / Lapak">Pedagang Pasar / Lapak</option>
                <option value="Perangkat Desa / Guru / Swasta">Perangkat Desa / Guru / Swasta</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/50 text-xs text-amber-900 dark:text-amber-200">
              <span className="font-bold">Simpanan Pokok:</span> Rp 50.000 (Merupakan simpanan tabungan modal resmi milik anggota yang diperhitungkan dalam pembagian SHU tahunan).
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#C62828] hover:bg-[#B71C1C] text-white py-3.5 rounded-xl font-extrabold shadow-lg transition-transform transform active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Daftar Sekarang via WhatsApp</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
