<script lang="ts">
  import StatCard from '$lib/shared/presentation/components/ui/StatCard.svelte';
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockDriverStats, mockJadwal, mockLembur } from '$lib/shared/infrastructure/mock/mockData';

  // Assume logged in driver id is 'd1' (Budi Santoso)
  const stats = mockDriverStats('d1');
  let driverJadwal = $state(mockJadwal.filter(j => j.driver_id === 'd1'));
  let driverLembur = $state(mockLembur.filter(l => l.driver_id === 'd1'));
</script>

<div class="dashboard-container fade-in">
  <div class="page-header">
    <h1>Dashboard Pengemudi</h1>
    <p>Selamat datang kembali! Berikut info jadwal tugas mengemudi dan lembur Anda.</p>
  </div>

  <div class="stats-grid">
    <StatCard
      icon="📅"
      label="Tugas Hari Ini"
      value={stats.jadwalHariIni}
      color="navy"
    />
    <StatCard
      icon="🚗"
      label="Total Penugasan"
      value={stats.totalJadwal}
      color="blue"
    />
    <StatCard
      icon="✅"
      label="Penugasan Selesai"
      value={stats.jadwalSelesai}
      color="green"
    />
    <StatCard
      icon="💰"
      label="Klaim Lembur Disetujui"
      value={`${stats.lemburDisetujui} / ${stats.totalLembur}`}
      color="amber"
    />
  </div>

  <div class="sections-grid">
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Jadwal Tugas Anda</h3>
        <a href="/driver/jadwal" class="btn btn-outline btn-sm">Lihat Semua</a>
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Kode Booking</th>
              <th>Kendaraan</th>
              <th>Tanggal</th>
              <th>Jam Berangkat</th>
              <th>Tujuan</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {#each driverJadwal as j}
              <tr>
                <td class="font-mono text-bold">{j.booking_kode}</td>
                <td class="text-bold">{j.kendaraan_nopol}</td>
                <td>{j.tanggal}</td>
                <td>{j.jam_berangkat}</td>
                <td>{j.tujuan}</td>
                <td>
                  <Badge variant={j.status === 'selesai' ? 'secondary' : j.status === 'berjalan' ? 'info' : 'success'}>
                    {j.status}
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
  .font-mono {
    font-family: monospace;
  }
  .text-bold {
    font-weight: 600;
  }
  .sections-grid {
    margin-top: 24px;
  }
</style>
