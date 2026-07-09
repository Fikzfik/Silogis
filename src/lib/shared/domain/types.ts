export type BookingStatus = 'pending' | 'disetujui' | 'ditolak' | 'selesai' | 'berjalan';
export type KendaraanStatus = 'tersedia' | 'digunakan' | 'maintenance';
export type LemburStatus = 'diajukan' | 'disetujui' | 'ditolak';

export interface Kendaraan {
  id: string;
  nama: string;
  kategori: string;
  lokasi: string;
  hari_disewa: string[];
  fasilitas: string[];
  harga_unair: number;
  harga_non_unair: number;
  kapasitas: number;
  deskripsi: string;
  nopol: string; // nomor polisi
  no_bpkb: string;
  tahun: number;
  no_mesin: string;
  no_rangka: string;
  foto_utama?: string;
  foto_pendukung1?: string;
  foto_pendukung2?: string;
  merk?: string;
  tipe?: string;
}

// ---- Driver ----
export interface Driver {
  id: string;
  nip: string;
  nama: string;
  no_sim: string;
  telp: string;
  alamat: string;
  status: 'aktif' | 'nonaktif';
  foto?: string;
}

// ---- Trayek ----
export interface Trayek {
  id: string;
  jurusan: string;
  harga: string;
  kota_tujuan: string;
  harga_mobil?: string;
  harga_bus_kecil?: string;
  harga_bus_besar?: string;
  lembur_mobil?: string;
  lembur_bus_kecil?: string;
  lembur_bus_besar?: string;
  kernet_bus_kecil?: string;
  kernet_bus_kecil_lembur?: string;
  kernet_bus_besar?: string;
  kernet_bus_besar_lembur?: string;
}

// ---- Wilayah ----
export interface Wilayah {
  id: string;
  nama: string;
  kota: string;
  provinsi: string;
}

// ---- Fasilitas ----
export interface Fasilitas {
  id: string;
  nama: string;
  deskripsi?: string;
}

// ---- Booking ----
export interface Booking {
  id: string;
  kode_booking: string;
  user_id: string;
  user_nama: string;
  user_divisi: string;
  kendaraan_id?: string;
  kendaraan?: Pick<Kendaraan, 'nopol' | 'merk' | 'tipe'>;
  driver_id?: string;
  driver_nama?: string;
  trayek_id?: string;
  trayek_nama?: string;
  tujuan: string;
  keperluan: string;
  tanggal_berangkat: string;
  tanggal_kembali: string;
  penumpang: number;
  status: BookingStatus;
  catatan?: string;
  bukti_url?: string;
  created_at: string;
}

// ---- Jadwal ----
export interface Jadwal {
  id: string;
  booking_id: string;
  booking_kode: string;
  driver_id: string;
  driver_nama: string;
  kendaraan_id: string;
  kendaraan_nopol: string;
  tanggal: string;
  jam_berangkat: string;
  jam_kembali?: string;
  tujuan: string;
  status: 'terjadwal' | 'berjalan' | 'selesai' | 'dibatalkan';
}

// ---- Lembur ----
export interface Lembur {
  id: string;
  driver_id: string;
  driver_nama: string;
  booking_id: string;
  tanggal: string;
  jam_mulai: string;
  jam_selesai: string;
  total_jam: number;
  biaya_per_jam: number;
  total_biaya: number;
  alasan: string;
  status: LemburStatus;
}

// ---- Penilaian ----
export interface Penilaian {
  id: string;
  booking_id: string;
  user_id: string;
  user_nama: string;
  driver_nama: string;
  kendaraan_nopol: string;
  rating_driver: number;
  rating_kendaraan: number;
  rating_layanan: number;
  komentar?: string;
  created_at: string;
}

// ---- Account (for admin management) ----
export interface Account {
  id: string;
  email: string;
  username: string;
  role: 'Admin' | 'Petugas Ruangan' | 'Petugas Kendaraan';
  created_at?: string;
}
