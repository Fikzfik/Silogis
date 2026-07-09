<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockJadwal } from '$lib/shared/infrastructure/mock/mockData';

  let schedules = $state(mockJadwal);
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Jadwal Perjalanan & Penugasan</h1>
    <p>Lihat semua penugasan driver dan jadwal kendaraan operasional.</p>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Kode Booking</th>
            <th>Driver Penanggung Jawab</th>
            <th>No. Polisi Kendaraan</th>
            <th>Tanggal Berangkat</th>
            <th>Jam Berangkat</th>
            <th>Jam Kembali</th>
            <th>Tujuan</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {#each schedules as schedule}
            <tr>
              <td class="font-mono text-bold">{schedule.booking_kode}</td>
              <td class="text-bold">{schedule.driver_nama}</td>
              <td class="font-mono">{schedule.kendaraan_nopol}</td>
              <td>{schedule.tanggal}</td>
              <td>{schedule.jam_berangkat}</td>
              <td>{schedule.jam_kembali || '-'}</td>
              <td>{schedule.tujuan}</td>
              <td>
                <Badge variant={schedule.status === 'selesai' ? 'secondary' : schedule.status === 'berjalan' ? 'info' : 'success'}>
                  {schedule.status}
                </Badge>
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
</style>
