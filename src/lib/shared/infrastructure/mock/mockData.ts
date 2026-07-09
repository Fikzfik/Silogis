import type {
  Kendaraan, Driver, Trayek, Wilayah, Fasilitas,
  Booking, Jadwal, Lembur, Penilaian, Account
} from '$lib/shared/domain/types';

// ---- Users / Accounts ----
export const mockAccounts: Account[] = [
  { id: '1', email: 'admin@gmail.com', username: 'admin', role: 'Admin', created_at: '2024-01-10' },
  { id: '2', email: 'petugas_ruangan@unair.ac.id', username: 'petugas_ruangan', role: 'Petugas Ruangan', created_at: '2024-01-15' },
  { id: '3', email: 'petugas_kendaraan@unair.ac.id', username: 'petugas_kendaraan', role: 'Petugas Kendaraan', created_at: '2024-02-01' },
];

// ---- Mock Auth Credentials ----
export const mockCredentials = [
  { nipnik: '198001010001', password: 'admin123',  role: 'admin',  name: 'Dr. Andi Wibowo, M.T.',  divisi: 'Biro Umum' },
  { nipnik: '198001010002', password: 'driver123', role: 'driver', name: 'Budi Santoso',            divisi: '-' },
  { nipnik: '198001010003', password: 'user123',   role: 'user',   name: 'Siti Rahayu, S.E.',       divisi: 'FEB' },
];

// ---- Kendaraan ----
export const mockKendaraan: Kendaraan[] = [
  {
    id: 'k1',
    nama: 'Hiace commuter plat merah',
    kategori: 'Mobil',
    lokasi: 'kampus c',
    hari_disewa: ['sabtu', 'minggu'],
    fasilitas: ['AC', 'Musik'],
    harga_unair: 350000,
    harga_non_unair: 600000,
    kapasitas: 16,
    deskripsi: 'Minibus',
    nopol: 'L 7568 AP',
    no_bpkb: '1234',
    tahun: 2022,
    no_mesin: '708765',
    no_rangka: '12233',
    foto_utama: '/unair_building.png',
    merk: 'Toyota',
    tipe: 'Hiace'
  },
  {
    id: 'k2',
    nama: 'Elf Long Executive',
    kategori: 'Mobil',
    lokasi: 'kampus b',
    hari_disewa: ['senin', 'selasa', 'rabu', 'kamis', 'jumat'],
    fasilitas: ['AC', 'WiFi', 'Tv'],
    harga_unair: 500000,
    harga_non_unair: 850000,
    kapasitas: 12,
    deskripsi: 'Elf Long untuk tamu VIP',
    nopol: 'L 5678 CD',
    no_bpkb: '5678',
    tahun: 2021,
    no_mesin: '987654',
    no_rangka: '54321',
    merk: 'Isuzu',
    tipe: 'Elf'
  },
  {
    id: 'k3',
    nama: 'Innova Reborn',
    kategori: 'Mobil',
    lokasi: 'kampus a',
    hari_disewa: ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'],
    fasilitas: ['AC', 'WiFi'],
    harga_unair: 400000,
    harga_non_unair: 700000,
    kapasitas: 7,
    deskripsi: 'Mobil MPV keluarga premium',
    nopol: 'L 9012 EF',
    no_bpkb: '9012',
    tahun: 2023,
    no_mesin: '123987',
    no_rangka: '98712',
    merk: 'Toyota',
    tipe: 'Innova'
  }
];

// ---- Driver ----
export const mockDrivers: Driver[] = [
  { id: 'd1', nip: '198001010002', nama: 'Budi Santoso',   no_sim: 'SIM-B-2019-001', telp: '081234567890', alamat: 'Jl. Kenanga 12, Surabaya', status: 'aktif' },
  { id: 'd2', nip: '198001010004', nama: 'Rudi Hermawan',  no_sim: 'SIM-B-2020-002', telp: '081234567891', alamat: 'Jl. Mawar 5, Surabaya',   status: 'aktif' },
  { id: 'd3', nip: '198001010006', nama: 'Agus Prasetyo',  no_sim: 'SIM-B-2018-003', telp: '081234567892', alamat: 'Jl. Melati 8, Sidoarjo',  status: 'nonaktif' },
  { id: 'd4', nip: '198001010009', nama: 'Slamet Riyadi',  no_sim: 'SIM-B-2021-004', telp: '081234567893', alamat: 'Jl. Dahlia 3, Surabaya',  status: 'aktif' },
];

// ---- Trayek ----
export const mockTrayek: Trayek[] = [
  {
    id: 't1',
    jurusan: 'Trayek D',
    harga: '250.000',
    kota_tujuan: 'Blitar, Jember, Lumajang, Madiun, Tulungagung, Trenggalek, tempat lain sewilayah',
    harga_mobil: '250000',
    lembur_mobil: '125000',
    harga_bus_kecil: '500000',
    lembur_bus_kecil: '150000',
    harga_bus_besar: '850000',
    lembur_bus_besar: '175000',
    kernet_bus_kecil: '150000',
    kernet_bus_kecil_lembur: '25000',
    kernet_bus_besar: '200000',
    kernet_bus_besar_lembur: '30000'
  },
  {
    id: 't2',
    jurusan: 'Trayek A',
    harga: '100.000',
    kota_tujuan: 'Dalam kota, Bangil, Bangkalan, Krian, Sidoarjo, tempat lain sewilayah',
    harga_mobil: '100000',
    lembur_mobil: '50000',
    harga_bus_kecil: '150000',
    lembur_bus_kecil: '75000',
    harga_bus_besar: '200000',
    lembur_bus_besar: '100000',
    kernet_bus_kecil: '75000',
    kernet_bus_kecil_lembur: '37500',
    kernet_bus_besar: '100000',
    kernet_bus_besar_lembur: '15000'
  },
  {
    id: 't3',
    jurusan: 'Trayek E',
    harga: '150.000',
    kota_tujuan: 'Jombang, Lamongan, Kertosono, Mojokerto, Pandaan, Pasuruan, tempat lain sewilayah',
    harga_mobil: '150000',
    lembur_mobil: '75000',
    harga_bus_kecil: '200000',
    lembur_bus_kecil: '10000',
    harga_bus_besar: '250000',
    lembur_bus_besar: '125000',
    kernet_bus_kecil: '75000',
    kernet_bus_kecil_lembur: '37500',
    kernet_bus_besar: '125000',
    kernet_bus_besar_lembur: '20000'
  },
  {
    id: 't4',
    jurusan: 'Trayek F',
    harga: '300.000',
    kota_tujuan: 'Bondowoso, Pacitan, Ngawi, Ponorogo, tempat lain sewilayah',
    harga_mobil: '300000',
    lembur_mobil: '150000',
    harga_bus_kecil: '350000',
    lembur_bus_kecil: '175000',
    harga_bus_besar: '400000',
    lembur_bus_besar: '200000',
    kernet_bus_kecil: '150000',
    kernet_bus_kecil_lembur: '75000',
    kernet_bus_besar: '225000',
    kernet_bus_besar_lembur: '35000'
  },
  {
    id: 't5',
    jurusan: 'Luar Provinsi',
    harga: '400.000',
    kota_tujuan: 'Banyuwangi, Pacitan dan Luar Provinsi',
    harga_mobil: '400000',
    lembur_mobil: '200000',
    harga_bus_kecil: '450000',
    lembur_bus_kecil: '225000',
    harga_bus_besar: '500000',
    lembur_bus_besar: '250000',
    kernet_bus_kecil: '225000',
    kernet_bus_kecil_lembur: '112500',
    kernet_bus_besar: '275000',
    kernet_bus_besar_lembur: '40000'
  },
  {
    id: 't6',
    jurusan: 'Trayek C',
    harga: '200.000',
    kota_tujuan: 'Batu, Bojonegoro, Kertosono, Kediri, Malang, Nganjuk',
    harga_mobil: '200000',
    lembur_mobil: '100000',
    harga_bus_kecil: '250000',
    lembur_bus_kecil: '125000',
    harga_bus_besar: '300000',
    lembur_bus_besar: '150000',
    kernet_bus_kecil: '125000',
    kernet_bus_kecil_lembur: '37500',
    kernet_bus_besar: '150000',
    kernet_bus_besar_lembur: '25000'
  }
];

// ---- Wilayah ----
export const mockWilayah: Wilayah[] = [
  { id: 'w1', nama: 'Kampus A', kota: 'Surabaya', provinsi: 'Jawa Timur' },
  { id: 'w2', nama: 'Kampus B', kota: 'Surabaya', provinsi: 'Jawa Timur' },
  { id: 'w3', nama: 'Kampus C', kota: 'Banyuwangi', provinsi: 'Jawa Timur' },
  { id: 'w4', nama: 'RSUA',    kota: 'Surabaya', provinsi: 'Jawa Timur' },
];

// ---- Fasilitas ----
export const mockFasilitas: Fasilitas[] = [
  { id: 'f1', nama: 'AC',           deskripsi: 'Air Conditioner standar' },
  { id: 'f2', nama: 'WiFi',         deskripsi: 'Internet nirkabel di kendaraan' },
  { id: 'f3', nama: 'GPS Tracking', deskripsi: 'Pelacak posisi real-time' },
  { id: 'f4', nama: 'TV Monitor',   deskripsi: 'Layar hiburan di perjalanan' },
  { id: 'f5', nama: 'First Aid Kit',deskripsi: 'Kotak P3K darurat' },
];

// ---- Bookings ----
export const mockBookings: Booking[] = [
  {
    id: 'b1', kode_booking: 'BK-2025-0001',
    user_id: '3', user_nama: 'Siti Rahayu, S.E.', user_divisi: 'FEB',
    kendaraan_id: 'k1', kendaraan: { nopol: 'L 1234 AB', merk: 'Toyota', tipe: 'Hiace' },
    driver_id: 'd1', driver_nama: 'Budi Santoso',
    trayek_id: 't1', trayek_nama: 'Surabaya - Malang',
    tujuan: 'Malang - Seminar Nasional FEB', keperluan: 'Transportasi peserta seminar',
    tanggal_berangkat: '2025-07-10', tanggal_kembali: '2025-07-11', penumpang: 8,
    status: 'disetujui', created_at: '2025-07-01',
  },
  {
    id: 'b2', kode_booking: 'BK-2025-0002',
    user_id: '5', user_nama: 'Dewi Kusuma, M.Hum.', user_divisi: 'FIB',
    kendaraan_id: 'k3', kendaraan: { nopol: 'L 9012 EF', merk: 'Toyota', tipe: 'Innova' },
    driver_id: 'd2', driver_nama: 'Rudi Hermawan',
    tujuan: 'Sidoarjo - Penelitian Lapangan', keperluan: 'Survey lapangan Tim FIB',
    tanggal_berangkat: '2025-07-12', tanggal_kembali: '2025-07-12', penumpang: 5,
    status: 'pending', created_at: '2025-07-05',
  },
  {
    id: 'b3', kode_booking: 'BK-2025-0003',
    user_id: '7', user_nama: 'Lestari Putri, S.Kom.', user_divisi: 'FKTI',
    kendaraan_id: 'k2', kendaraan: { nopol: 'L 5678 CD', merk: 'Isuzu', tipe: 'Elf' },
    driver_id: 'd1', driver_nama: 'Budi Santoso',
    trayek_id: 't2', trayek_nama: 'Surabaya - Gresik',
    tujuan: 'Gresik - Studi Industri', keperluan: 'Kunjungan industri mahasiswa FKTI',
    tanggal_berangkat: '2025-07-08', tanggal_kembali: '2025-07-08', penumpang: 11,
    status: 'selesai', created_at: '2025-06-28',
  },
  {
    id: 'b4', kode_booking: 'BK-2025-0004',
    user_id: '8', user_nama: 'Hendra Gunawan', user_divisi: 'FK',
    kendaraan_id: 'k6', kendaraan: { nopol: 'L 2468 KL', merk: 'Toyota', tipe: 'Fortuner' },
    driver_id: 'd4', driver_nama: 'Slamet Riyadi',
    tujuan: 'RSUA - Pendampingan Pasien', keperluan: 'Antar jemput tim dokter',
    tanggal_berangkat: '2025-07-15', tanggal_kembali: '2025-07-15', penumpang: 3,
    status: 'pending', created_at: '2025-07-06',
  },
  {
    id: 'b5', kode_booking: 'BK-2025-0005',
    user_id: '3', user_nama: 'Siti Rahayu, S.E.', user_divisi: 'FEB',
    tujuan: 'Surabaya - Rapat Koordinasi', keperluan: 'Rapat Dekan FEB se-Jawa Timur',
    tanggal_berangkat: '2025-07-20', tanggal_kembali: '2025-07-20', penumpang: 4,
    status: 'ditolak', catatan: 'Kendaraan tidak tersedia pada tanggal tersebut', created_at: '2025-07-04',
  },
];

// ---- Jadwal ----
export const mockJadwal: Jadwal[] = [
  {
    id: 'j1', booking_id: 'b1', booking_kode: 'BK-2025-0001',
    driver_id: 'd1', driver_nama: 'Budi Santoso',
    kendaraan_id: 'k1', kendaraan_nopol: 'L 1234 AB',
    tanggal: '2025-07-10', jam_berangkat: '07:00', jam_kembali: '18:00',
    tujuan: 'Malang - Seminar Nasional FEB', status: 'terjadwal',
  },
  {
    id: 'j2', booking_id: 'b3', booking_kode: 'BK-2025-0003',
    driver_id: 'd1', driver_nama: 'Budi Santoso',
    kendaraan_id: 'k2', kendaraan_nopol: 'L 5678 CD',
    tanggal: '2025-07-08', jam_berangkat: '08:00', jam_kembali: '16:30',
    tujuan: 'Gresik - Studi Industri', status: 'selesai',
  },
  {
    id: 'j3', booking_id: 'b4', booking_kode: 'BK-2025-0004',
    driver_id: 'd4', driver_nama: 'Slamet Riyadi',
    kendaraan_id: 'k6', kendaraan_nopol: 'L 2468 KL',
    tanggal: '2025-07-15', jam_berangkat: '09:00',
    tujuan: 'RSUA - Pendampingan Pasien', status: 'terjadwal',
  },
];

// ---- Lembur ----
export const mockLembur: Lembur[] = [
  {
    id: 'l1', driver_id: 'd1', driver_nama: 'Budi Santoso', booking_id: 'b3',
    tanggal: '2025-07-08', jam_mulai: '16:30', jam_selesai: '18:30',
    total_jam: 2, biaya_per_jam: 50000, total_biaya: 100000,
    alasan: 'Kemacetan di jalan tol saat kembali', status: 'disetujui',
  },
  {
    id: 'l2', driver_id: 'd2', driver_nama: 'Rudi Hermawan', booking_id: 'b2',
    tanggal: '2025-07-12', jam_mulai: '17:00', jam_selesai: '19:00',
    total_jam: 2, biaya_per_jam: 50000, total_biaya: 100000,
    alasan: 'Acara selesai lebih lambat dari jadwal', status: 'diajukan',
  },
];

// ---- Penilaian ----
export const mockPenilaian: Penilaian[] = [
  {
    id: 'p1', booking_id: 'b3', user_id: '7', user_nama: 'Lestari Putri, S.Kom.',
    driver_nama: 'Budi Santoso', kendaraan_nopol: 'L 5678 CD',
    rating_driver: 5, rating_kendaraan: 4, rating_layanan: 5,
    komentar: 'Driver sangat profesional dan tepat waktu. Kendaraan bersih.',
    created_at: '2025-07-08',
  },
];

// ---- Dashboard Stats ----
export const mockAdminStats = {
  totalBooking:    mockBookings.length,
  bookingPending:  mockBookings.filter(b => b.status === 'pending').length,
  totalKendaraan:  mockKendaraan.length,
  kendaraanAktif:  mockKendaraan.length,
  totalDriver:     mockDrivers.length,
  driverAktif:     mockDrivers.filter(d => d.status === 'aktif').length,
  totalPengguna:   mockAccounts.filter(a => a.role !== 'Admin').length,
};

export const mockUserStats = (userId: string) => {
  const userBookings = mockBookings.filter(b => b.user_id === userId);
  return {
    totalBooking:    userBookings.length,
    bookingAktif:    userBookings.filter(b => ['pending','disetujui','berjalan'].includes(b.status)).length,
    bookingSelesai:  userBookings.filter(b => b.status === 'selesai').length,
    bookingDitolak:  userBookings.filter(b => b.status === 'ditolak').length,
  };
};

export const mockDriverStats = (driverId: string) => {
  const driverJadwal = mockJadwal.filter(j => j.driver_id === driverId);
  const driverLembur = mockLembur.filter(l => l.driver_id === driverId);
  return {
    jadwalHariIni:   driverJadwal.filter(j => j.tanggal === '2025-07-10').length,
    totalJadwal:     driverJadwal.length,
    jadwalSelesai:   driverJadwal.filter(j => j.status === 'selesai').length,
    totalLembur:     driverLembur.length,
    lemburDisetujui: driverLembur.filter(l => l.status === 'disetujui').length,
  };
};
