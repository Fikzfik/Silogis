<script lang="ts">
  import StatCard from '$lib/shared/presentation/components/ui/StatCard.svelte';
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockUserStats, mockBookings } from '$lib/shared/infrastructure/mock/mockData';

  // Assume user is logged in with ID '3' (Siti Rahayu)
  const stats = mockUserStats('3');
  let myBookings = $derived(mockBookings.filter(b => b.user_id === '3'));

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
  <div class="page-header">
    <h1>Dashboard Pengguna</h1>
    <p>Kelola sewa kendaraan, pantau status pengajuan, dan lihat riwayat perjalanan Anda.</p>
  </div>

  <div class="stats-grid">
    <StatCard
      icon="📦"
      label="Total Pengajuan"
      value={stats.totalBooking}
      color="navy"
    />
    <StatCard
      icon="⏳"
      label="Pengajuan Aktif"
      value={stats.bookingAktif}
      color="blue"
    />
    <StatCard
      icon="✅"
      label="Pengajuan Selesai"
      value={stats.bookingSelesai}
      color="green"
    />
    <StatCard
      icon="❌"
      label="Pengajuan Ditolak"
      value={stats.bookingDitolak}
      color="red"
    />
  </div>

  <div class="card mt-24">
    <div class="card-header">
      <h3 class="card-title">Booking Aktif & Riwayat Terakhir</h3>
      <a href="/user/booking" class="btn btn-primary btn-sm">Buat Booking Baru</a>
    </div>
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Kode Booking</th>
            <th>Tujuan Perjalanan</th>
            <th>Keperluan</th>
            <th>Tanggal Berangkat</th>
            <th>Tanggal Kembali</th>
            <th>Status</th>
            <th>Catatan Admin / Driver</th>
          </tr>
        </thead>
        <tbody>
          {#each myBookings as booking}
            <tr>
              <td class="font-mono text-bold">{booking.kode_booking}</td>
              <td class="text-bold">{booking.tujuan}</td>
              <td>{booking.keperluan}</td>
              <td>{booking.tanggal_berangkat}</td>
              <td>{booking.tanggal_kembali}</td>
              <td>
                <Badge variant={getBadgeVariant(booking.status)} dot>
                  {booking.status}
                </Badge>
              </td>
              <td>
                {#if booking.driver_nama}
                  <span>Driver: <b>{booking.driver_nama}</b></span>
                {:else if booking.catatan}
                  <span class="note-text">{booking.catatan}</span>
                {:else}
                  <span class="note-text-empty">- Tidak ada catatan -</span>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<style>
  .font-mono {
    font-family: monospace;
  }
  .text-bold {
    font-weight: 600;
  }
  .mt-24 {
    margin-top: 24px;
  }
  .note-text {
    font-size: 0.8125rem;
    color: var(--text-secondary);
  }
  .note-text-empty {
    font-size: 0.8125rem;
    color: var(--text-muted);
    font-style: italic;
  }
</style>
