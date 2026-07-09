import type {
  Kendaraan, Driver, Trayek, Wilayah, Fasilitas,
  Booking, Jadwal, Lembur, Penilaian, Account
} from '$lib/shared/domain/types';

// ---- Users / Accounts ----
export const mockAccounts: Account[] = [
  { id: '1', nipnik: '198001010001', nama: 'Dr. Andi Wibowo, M.T.', email: 'andi.wibowo@unair.ac.id', role: 'admin',  divisi: 'Biro Umum', status: 'aktif', created_at: '2024-01-10' },
  { id: '2', nipnik: '198001010002', nama: 'Budi Santoso',          email: 'budi.santoso@unair.ac.id', role: 'driver', divisi: '-',          status: 'aktif', created_at: '2024-01-15' },
  { id: '3', nipnik: '198001010003', nama: 'Siti Rahayu, S.E.',     email: 'siti.rahayu@unair.ac.id',  role: 'user',   divisi: 'FEB',         status: 'aktif', created_at: '2024-02-01' },
  { id: '4', nipnik: '198001010004', nama: 'Rudi Hermawan',          email: 'rudi.hermawan@unair.ac.id', role: 'driver', divisi: '-',          status: 'aktif', created_at: '2024-02-10' },
  { id: '5', nipnik: '198001010005', nama: 'Dewi Kusuma, M.Hum.',   email: 'dewi.kusuma@unair.ac.id',  role: 'user',   divisi: 'FIB',         status: 'aktif', created_at: '2024-03-01' },
  { id: '6', nipnik: '198001010006', nama: 'Agus Prasetyo',          email: 'agus.prasetyo@unair.ac.id', role: 'driver', divisi: '-',          status: 'nonaktif', created_at: '2024-03-05' },
  { id: '7', nipnik: '198001010007', nama: 'Lestari Putri, S.Kom.', email: 'lestari.putri@unair.ac.id', role: 'user',  divisi: 'FKTI',        status: 'aktif', created_at: '2024-03-15' },
  { id: '8', nipnik: '198001010008', nama: 'Hendra Gunawan',         email: 'hendra.gunawan@unair.ac.id', role: 'user', divisi: 'FK',         status: 'aktif', created_at: '2024-04-01' },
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
    status: 'tersedia',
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
    status: 'digunakan',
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
    status: 'tersedia',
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
  { id: 't1', kode: 'TRY-001', nama: 'Surabaya - Malang',    asal: 'Surabaya', tujuan: 'Malang',    jarak_km: 92,  estimasi_jam: 2.5, biaya: 250000 },
  { id: 't2', kode: 'TRY-002', nama: 'Surabaya - Gresik',    asal: 'Surabaya', tujuan: 'Gresik',    jarak_km: 25,  estimasi_jam: 1,   biaya: 100000 },
  { id: 't3', kode: 'TRY-003', nama: 'Surabaya - Sidoarjo',  asal: 'Surabaya', tujuan: 'Sidoarjo',  jarak_km: 30,  estimasi_jam: 1,   biaya: 120000 },
  { id: 't4', kode: 'TRY-004', nama: 'Surabaya - Mojokerto', asal: 'Surabaya', tujuan: 'Mojokerto', jarak_km: 52,  estimasi_jam: 1.5, biaya: 175000 },
  { id: 't5', kode: 'TRY-005', nama: 'Surabaya - Pasuruan',  asal: 'Surabaya', tujuan: 'Pasuruan',  jarak_km: 65,  estimasi_jam: 2,   biaya: 200000 },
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
  kendaraanAktif:  mockKendaraan.filter(k => k.status === 'tersedia').length,
  totalDriver:     mockDrivers.length,
  driverAktif:     mockDrivers.filter(d => d.status === 'aktif').length,
  totalPengguna:   mockAccounts.filter(a => a.role === 'user').length,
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
