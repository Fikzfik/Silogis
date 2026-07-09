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

  function getVehicleStatusVariant(status: string) {
    switch (status) {
      case 'tersedia':   return 'success';
      case 'digunakan':   return 'info';
      case 'maintenance': return 'danger';
      default:            return 'default';
    }
  }
</script>

<div class="dashboard-container fade-in">
  <div class="page-header">
    <h1>Dashboard Manajemen</h1>
    <p>Selamat datang di sistem manajemen kendaraan & booking Universitas Airlangga.</p>
  </div>

  <!-- STATS GRID -->
  <div class="stats-grid">
    <StatCard
      icon="📦"
      label="Total Booking"
      value={mockAdminStats.totalBooking}
      change="+12%"
      changeType="up"
      color="blue"
    />
    <StatCard
      icon="⏳"
      label="Booking Pending"
      value={mockAdminStats.bookingPending}
      change="Butuh Tindakan"
      changeType="neutral"
      color="amber"
    />
    <StatCard
      icon="🚗"
      label="Total Kendaraan"
      value={mockAdminStats.totalKendaraan}
      change={`${mockAdminStats.kendaraanAktif} Tersedia`}
      changeType="up"
      color="navy"
    />
    <StatCard
      icon="👨‍✈️"
      label="Driver Aktif"
      value={mockAdminStats.totalDriver}
      change={`${mockAdminStats.driverAktif} Aktif`}
      changeType="up"
      color="green"
    />
  </div>

  <div class="dashboard-sections">
    <!-- RECENT BOOKINGS -->
    <div class="card section-card">
      <div class="card-header">
        <h3 class="card-title">Booking Terbaru</h3>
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

    <!-- VEHICLE STATUS OVERVIEW -->
    <div class="card section-card">
      <div class="card-header">
        <h3 class="card-title">Status Kendaraan</h3>
        <a href="/admin/kendaraan" class="btn btn-outline btn-sm">Kelola</a>
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>No. Polisi</th>
              <th>Nama Kendaraan</th>
              <th>Kapasitas</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {#each vehicles as vehicle}
              <tr>
                <td class="font-mono text-bold">{vehicle.nopol}</td>
                <td>{vehicle.nama}</td>
                <td>{vehicle.kapasitas} Kursi</td>
                <td>
                  <Badge variant={getVehicleStatusVariant(vehicle.status)}>
                    {vehicle.status}
                  </Badge>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>

<style>
  .dashboard-sections {
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    gap: 24px;
  }

  @media (max-width: 1024px) {
    .dashboard-sections {
      grid-template-columns: 1fr;
    }
  }

  .font-mono {
    font-family: monospace;
    font-size: 0.875rem;
  }

  .text-bold {
    font-weight: 600;
  }

  .user-cell, .date-cell {
    display: flex;
    flex-direction: column;
  }

  .user-cell-name {
    font-weight: 500;
    color: var(--text-primary);
  }

  .user-cell-sub, .date-cell-sub {
    font-size: 0.75rem;
    color: var(--text-muted);
  }
</style>
