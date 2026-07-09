<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockJadwal } from '$lib/shared/infrastructure/mock/mockData';

  let schedules = $state(mockJadwal.filter(j => j.driver_id === 'd1'));

  function handleStart(id: string) {
    schedules = schedules.map(s => s.id === id ? { ...s, status: 'berjalan' as const } : s);
  }

  function handleComplete(id: string) {
    schedules = schedules.map(s => s.id === id ? { ...s, status: 'selesai' as const } : s);
  }
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Jadwal Tugas Mengemudi</h1>
    <p>Kelola dan update status perjalanan tugas yang diberikan kepada Anda.</p>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Kode Booking</th>
            <th>Kendaraan (Nopol)</th>
            <th>Tanggal Perjalanan</th>
            <th>Jam Berangkat</th>
            <th>Jam Selesai/Kembali</th>
            <th>Tujuan</th>
            <th>Status</th>
            <th>Aksi Perjalanan</th>
          </tr>
        </thead>
        <tbody>
          {#each schedules as s}
            <tr>
              <td class="font-mono text-bold">{s.booking_kode}</td>
              <td class="text-bold">{s.kendaraan_nopol}</td>
              <td>{s.tanggal}</td>
              <td>{s.jam_berangkat}</td>
              <td>{s.jam_kembali || '-'}</td>
              <td>{s.tujuan}</td>
              <td>
                <Badge variant={s.status === 'selesai' ? 'secondary' : s.status === 'berjalan' ? 'info' : 'success'}>
                  {s.status}
                </Badge>
              </td>
              <td>
                {#if s.status === 'terjadwal'}
                  <button class="btn btn-primary btn-sm" onclick={() => handleStart(s.id)}>Mulai Tugas</button>
                {:else if s.status === 'berjalan'}
                  <button class="btn btn-secondary btn-sm" onclick={() => handleComplete(s.id)}>Selesai Tugas</button>
                {:else}
                  <span class="completed-text">Perjalanan selesai</span>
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
  .completed-text {
    font-size: 0.8125rem;
    color: var(--text-muted);
  }
</style>
