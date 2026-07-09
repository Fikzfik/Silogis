<script lang="ts">
  import StatCard from '$lib/shared/presentation/components/ui/StatCard.svelte';
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockAdminStats, mockBookings, mockKendaraan } from '$lib/shared/infrastructure/mock/mockData';

  let bookings = $state(mockBookings.slice(0, 5));
  let vehicles = $state(mockKendaraan.slice(0, 4));

  function getBadgeVariant(status: string) {
    switch (status) {
      case 'disetujui': return 'success';
      case 'pending':   return 'warning';
      case 'ditolak':   return 'danger';
      case 'berjalan':  return 'info';
      case 'selesai':   return 'secondary';
      default:          return 'default';
    }
  }
</script>

<div class="dashboard-container fade-in">
  <!-- PAGE HEADER -->
  <div class="page-header">
    <div class="header-left">
      <h1>Dashboard Manajemen</h1>
      <p>Selamat datang di sistem manajemen kendaraan & booking Universitas Airlangga.</p>
    </div>
    <div class="header-right">
      <span class="live-indicator">
        <span class="pulse-dot"></span>
        Live Monitoring
      </span>
    </div>
  </div>

  <!-- BENTO GRID SYSTEM -->
  <div class="bento-grid">
    
    <!-- STAT 1: Total Booking (Col 1) -->
    <StatCard
      icon="📦"
      label="Total Booking"
      value={mockAdminStats.totalBooking}
      change="+12%"
      changeType="up"
      color="blue"
      class="bento-stat"
    />

    <!-- STAT 2: Pending Booking (Col 2) -->
    <StatCard
      icon="⏳"
      label="Booking Pending"
      value={mockAdminStats.bookingPending}
      change="Butuh Tindakan"
      changeType="neutral"
      color="amber"
      class="bento-stat"
    />

    <!-- STAT 3: Total Kendaraan (Col 3) -->
    <StatCard
      icon="🚗"
      label="Total Kendaraan"
      value={mockAdminStats.totalKendaraan}
      change={`${mockAdminStats.kendaraanAktif} Tersedia`}
      changeType="up"
      color="navy"
      class="bento-stat"
    />

    <!-- STAT 4: Driver Aktif (Col 4) -->
    <StatCard
      icon="👨‍✈️"
      label="Driver Aktif"
      value={mockAdminStats.totalDriver}
      change={`${mockAdminStats.driverAktif} Aktif`}
      changeType="up"
      color="green"
      class="bento-stat"
    />

    <!-- WIDE BENTO CARD: Recent Bookings (Col Span 3, Row Span 2) -->
    <div class="bento-card bento-bookings">
      <div class="card-header">
        <div class="header-title-box">
          <span class="card-subtitle">Pengajuan Masuk</span>
          <h3 class="card-title">Booking Terbaru</h3>
        </div>
        <a href="/admin/verifikasi" class="btn btn-outline btn-sm">Lihat Semua</a>
      </div>
      
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Kode</th>
              <th>Pemohon / Unit</th>
              <th>Tujuan</th>
              <th>Tanggal</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {#each bookings as booking}
              <tr>
                <td class="font-mono text-bold">{booking.kode_booking}</td>
                <td>
                  <div class="user-cell">
                    <span class="user-cell-name">{booking.user_nama}</span>
                    <span class="user-cell-sub">{booking.user_divisi}</span>
                  </div>
                </td>
                <td>{booking.tujuan}</td>
                <td>
                  <div class="date-cell">
                    <span>{booking.tanggal_berangkat}</span>
                    <span class="date-cell-sub">s/d {booking.tanggal_kembali}</span>
                  </div>
                </td>
                <td>
                  <Badge variant={getBadgeVariant(booking.status)} dot>
                    {booking.status}
                  </Badge>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>

    <!-- VERTICAL BENTO CARD: Quick Actions (Col Span 1, Row Span 2) -->
    <div class="bento-card bento-actions">
      <div class="card-header-simple">
        <span class="card-subtitle">Manajemen Pintar</span>
        <h3 class="card-title">Akses Cepat</h3>
      </div>
      
      <div class="actions-list">
        <a href="/admin/verifikasi" class="action-btn-link">
          <span class="action-icon icon-verify">🔑</span>
          <div class="action-details">
            <span class="action-name">Verifikasi Pengajuan</span>
            <span class="action-desc">Proses persetujuan izin booking</span>
          </div>
        </a>

        <a href="/admin/kendaraan" class="action-btn-link">
          <span class="action-icon icon-car">🚗</span>
          <div class="action-details">
            <span class="action-name">Kelola Kendaraan</span>
            <span class="action-desc">Update unit & data operasional</span>
          </div>
        </a>

        <a href="/admin/driver" class="action-btn-link">
          <span class="action-icon icon-driver">👨‍✈️</span>
          <div class="action-details">
            <span class="action-name">Kelola Driver</span>
            <span class="action-desc">Penjadwalan & performa driver</span>
          </div>
        </a>

        <a href="/admin/akun" class="action-btn-link">
          <span class="action-icon icon-user">👤</span>
          <div class="action-details">
            <span class="action-name">Kelola Akun User</span>
            <span class="action-desc">Modifikasi akun & role petugas</span>
          </div>
        </a>
      </div>
    </div>

    <!-- MEDIUM BENTO CARD: Vehicle Status Overview (Col Span 2, Row Span 1) -->
    <div class="bento-card bento-vehicles">
      <div class="card-header">
        <div class="header-title-box">
          <span class="card-subtitle">Daftar Operasional</span>
          <h3 class="card-title">Status Kendaraan</h3>
        </div>
        <a href="/admin/kendaraan" class="btn btn-outline btn-sm">Kelola</a>
      </div>
      
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>No. Polisi</th>
              <th>Nama Kendaraan</th>
              <th>Kapasitas</th>
            </tr>
          </thead>
          <tbody>
            {#each vehicles as vehicle}
              <tr>
                <td class="font-mono text-bold">{vehicle.nopol}</td>
                <td>{vehicle.nama}</td>
                <td>{vehicle.kapasitas} Kursi</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>

    <!-- SYSTEM CONNECTION INDICATORS BENTO CARD (Col Span 2, Row Span 1) -->
    <div class="bento-card bento-system">
      <div class="card-header-simple">
        <span class="card-subtitle">Status Sistem</span>
        <h3 class="card-title">Koneksi Backend & Database</h3>
      </div>
      
      <div class="system-grid">
        <div class="system-status-item">
          <div class="status-indicator active">
            <span class="status-dot"></span>
            <span class="status-text">Database MySQL</span>
          </div>
          <div class="status-meta">127.0.0.1:3306</div>
        </div>

        <div class="system-status-item">
          <div class="status-indicator active">
            <span class="status-dot"></span>
            <span class="status-text">Redis Session Store</span>
          </div>
          <div class="status-meta">127.0.0.1:6379</div>
        </div>

        <div class="system-status-item">
          <div class="status-indicator active">
            <span class="status-dot"></span>
            <span class="status-text">Go HTTP Host</span>
          </div>
          <div class="status-meta">127.0.0.1:3000</div>
        </div>

        <div class="system-status-item">
          <div class="status-indicator active">
            <span class="status-dot"></span>
            <span class="status-text">Cyber Campus API</span>
          </div>
          <div class="status-meta">Unair Upstream</div>
        </div>
      </div>
    </div>

  </div>
</div>

<style>
  /* Bento Container */
  .dashboard-container {
    width: 100%;
    padding: 4px;
    box-sizing: border-box;
  }

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  }

  .header-left h1 {
    font-size: 1.8rem;
    font-weight: 800;
    color: #0f172a;
    margin: 0 0 4px 0;
    letter-spacing: -0.02em;
  }

  .header-left p {
    font-size: 0.95rem;
    color: #64748b;
    margin: 0;
  }

  .live-indicator {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #16a34a;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    padding: 6px 12px;
    border-radius: 99px;
    letter-spacing: 0.05em;
  }

  .pulse-dot {
    width: 8px;
    height: 8px;
    background-color: #16a34a;
    border-radius: 50%;
    position: relative;
  }

  .pulse-dot::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: #16a34a;
    border-radius: 50%;
    animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
  }

  @keyframes ping {
    75%, 100% {
      transform: scale(2.5);
      opacity: 0;
    }
  }

  /* Bento Grid Layout */
  .bento-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-auto-rows: minmax(130px, auto);
    gap: 20px;
    width: 100%;
  }

  .bento-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 22px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
  }

  .bento-card:hover {
    box-shadow: 0 12px 24px -8px rgba(0, 75, 135, 0.08), 0 4px 8px -2px rgba(0, 0, 0, 0.02);
    transform: translateY(-2px);
    border-color: rgba(0, 75, 135, 0.15);
  }

  /* Bento Card spans */
  .bento-bookings {
    grid-column: span 3;
    grid-row: span 2;
  }

  .bento-actions {
    grid-column: span 1;
    grid-row: span 2;
  }

  .bento-vehicles {
    grid-column: span 2;
    grid-row: span 1;
    min-height: 200px;
  }

  .bento-system {
    grid-column: span 2;
    grid-row: span 1;
    min-height: 200px;
  }

  :global(.bento-stat) {
    grid-column: span 1 !important;
    border-radius: 16px !important;
    border: 1px solid #e2e8f0 !important;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02) !important;
    background: #ffffff !important;
  }

  /* Stat styling tweaks for bento integration */
  :global(.bento-stat:hover) {
    box-shadow: 0 12px 24px -8px rgba(0, 75, 135, 0.08) !important;
    border-color: rgba(0, 75, 135, 0.15) !important;
  }

  /* Card Headers */
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 18px;
    width: 100%;
  }

  .card-header-simple {
    margin-bottom: 18px;
    width: 100%;
  }

  .header-title-box {
    display: flex;
    flex-direction: column;
  }

  .card-subtitle {
    font-size: 0.72rem;
    font-weight: 700;
    color: #0284c7;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 4px;
  }

  .card-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
    letter-spacing: -0.01em;
  }

  /* Quick Actions Styling */
  .actions-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    margin-top: 4px;
  }

  .action-btn-link {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 10px;
    background: #f8fafc;
    border: 1px solid #f1f5f9;
    text-decoration: none;
    transition: all 0.2s ease;
  }

  .action-btn-link:hover {
    background: #f0f9ff;
    border-color: #bae6fd;
    transform: translateX(2px);
  }

  .action-icon {
    font-size: 1.25rem;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: #ffffff;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04);
  }

  .action-details {
    display: flex;
    flex-direction: column;
  }

  .action-name {
    font-size: 0.85rem;
    font-weight: 650;
    color: #1e293b;
  }

  .action-desc {
    font-size: 0.7rem;
    color: #64748b;
    margin-top: 1px;
  }

  /* System Indicators styling */
  .system-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    width: 100%;
    margin-top: 4px;
  }

  .system-status-item {
    background: #f8fafc;
    border: 1px solid #f1f5f9;
    border-radius: 10px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .status-indicator {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 650;
    font-size: 0.825rem;
  }

  .status-indicator.active {
    color: #0f172a;
  }

  .status-dot {
    width: 6.5px;
    height: 6.5px;
    background-color: #10b981;
    border-radius: 50%;
    display: inline-block;
    box-shadow: 0 0 8px #10b981;
  }

  .status-meta {
    font-family: monospace;
    font-size: 0.72rem;
    color: #64748b;
    padding-left: 14.5px;
  }

  /* Table styling inside bento cards */
  .table-wrapper {
    width: 100%;
    overflow-x: auto;
    flex: 1;
    margin-top: 4px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: 0.85rem;
  }

  th {
    color: #64748b;
    font-weight: 600;
    padding: 10px 12px;
    border-bottom: 1px solid #f1f5f9;
    font-size: 0.78rem;
  }

  td {
    padding: 10px 12px;
    border-bottom: 1px solid #f8fafc;
    color: #334155;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .font-mono {
    font-family: monospace;
    font-size: 0.8rem;
  }

  .text-bold {
    font-weight: 600;
  }

  .user-cell, .date-cell {
    display: flex;
    flex-direction: column;
  }

  .user-cell-name {
    font-weight: 550;
    color: #0f172a;
  }

  .user-cell-sub, .date-cell-sub {
    font-size: 0.72rem;
    color: #64748b;
  }

  /* Responsive Grid */
  @media (max-width: 1200px) {
    .bento-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .bento-bookings, .bento-actions, .bento-vehicles, .bento-system {
      grid-column: span 2;
    }
  }

  @media (max-width: 768px) {
    .bento-grid {
      grid-template-columns: 1fr;
    }
    .bento-bookings, .bento-actions, .bento-vehicles, .bento-system {
      grid-column: span 1;
    }
    .page-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }
    .system-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
