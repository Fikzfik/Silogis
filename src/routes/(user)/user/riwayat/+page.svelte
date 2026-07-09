<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockBookings } from '$lib/shared/infrastructure/mock/mockData';

  // Logged-in user is '3'
  let historyBookings = $derived(mockBookings.filter(b => b.user_id === '3' && b.status === 'selesai'));
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Riwayat Perjalanan Selesai</h1>
    <p>Lihat semua riwayat pemesanan sewa kendaraan dinas Anda yang telah selesai dilaksanakan.</p>
  </div>

  <div class="card">
    {#if historyBookings.length === 0}
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>
        </svg>
        <h3>Belum Ada Riwayat Perjalanan</h3>
        <p>Semua perjalanan Anda yang selesai akan tercatat di sini.</p>
      </div>
    {:else}
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Kode Booking</th>
              <th>Tujuan</th>
              <th>Keperluan</th>
              <th>Tanggal Berangkat</th>
              <th>Tanggal Kembali</th>
              <th>Tugasan Armada / Driver</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {#each historyBookings as b}
              <tr>
                <td class="font-mono text-bold">{b.kode_booking}</td>
                <td class="text-bold">{b.tujuan}</td>
                <td>{b.keperluan}</td>
                <td>{b.tanggal_berangkat}</td>
                <td>{b.tanggal_kembali}</td>
                <td>
                  {#if b.driver_nama}
                    <div class="assigned-wrap">
                      <span>🚗 {b.kendaraan?.merk} ({b.kendaraan?.nopol})</span>
                      <span>👨‍✈️ {b.driver_nama}</span>
                    </div>
                  {:else}
                    <span>-</span>
                  {/if}
                </td>
                <td>
                  <Badge variant="secondary">Selesai</Badge>
                </td>
                <td>
                  <a href="/user/penilaian" class="btn btn-outline btn-sm">Beri Nilai</a>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>
</div>

<style>
  .font-mono {
    font-family: monospace;
  }
  .text-bold {
    font-weight: 600;
  }
  .assigned-wrap {
    display: flex;
    flex-direction: column;
    font-size: 0.8125rem;
  }
  .assigned-wrap span:last-child {
    font-size: 0.75rem;
    color: var(--text-muted);
  }
</style>
