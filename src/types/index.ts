export interface Produk {
  id: string;
  nama: string;
  kategori: 'Sembako' | 'Pertanian' | 'Kerajinan' | 'Kuliner' | 'Jasa' | 'Lainnya';
  harga: number;
  deskripsi: string;
  stok: 'Tersedia' | 'Terbatas' | 'Habis';
  foto: string;
  rating: number;
  terjual: number;
}

export interface PotensiDesa {
  id: string;
  kategori: 'Pertanian' | 'Perkebunan' | 'Peternakan' | 'UMKM' | 'Wisata' | 'Kuliner' | 'Kerajinan';
  judul: string;
  deskripsiSingkat: string;
  deskripsiLengkap: string;
  foto: string;
  lokasi: string;
  kontakPerson?: string;
}

export interface Artikel {
  id: string;
  judul: string;
  tanggal: string;
  kategori: string;
  penulis: string;
  ringkasan: string;
  kontenLengkap: string;
  thumbnail: string;
  tags: string[];
}

export interface Promo {
  id: string;
  judul: string;
  banner: string;
  periode: string;
  targetEndDate: string; // ISO string for countdown
  deskripsi: string;
  kodePromo?: string;
  syarat: string[];
}

export interface Pengurus {
  id: string;
  nama: string;
  jabatan: string;
  foto: string;
  deskripsi: string;
  telepon?: string;
}

export interface Testimoni {
  id: string;
  nama: string;
  profesi: string;
  foto: string;
  isiText: string;
  rating: number;
}

export interface GaleriItem {
  id: string;
  judul: string;
  kategori: 'Kegiatan' | 'Pelatihan' | 'Produk' | 'Panen' | 'RAT' | 'UMKM';
  foto: string;
  tanggal: string;
  deskripsi: string;
}

export interface FAQItem {
  id: string;
  pertanyaan: string;
  jawaban: string;
  kategori: string;
}

export interface StatistikKoperasi {
  jumlahAnggota: number;
  produkUnggulan: number;
  umkmMitra: number;
  programAktif: number;
}

export interface KoperasiCMSData {
  namaKoperasi: string;
  desa: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  alamatLengkap: string;
  teleponWA: string;
  email: string;
  jamOperasional: string;
  googleMapsEmbedUrl: string;
  sosialMedia: {
    facebook: string;
    instagram: string;
    youtube: string;
    tiktok: string;
  };
  sejarah: string;
  visi: string;
  misi: string[];
  nilaiNilai: { judul: string; deskripsi: string; ikon: string }[];
  statistik: StatistikKoperasi;
  pengurus: Pengurus[];
  potensiDesa: PotensiDesa[];
  produk: Produk[];
  artikel: Artikel[];
  promo: Promo[];
  testimoni: Testimoni[];
  galeri: GaleriItem[];
  faq: FAQItem[];
}
