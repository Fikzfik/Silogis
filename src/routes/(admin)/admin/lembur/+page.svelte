<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockLembur } from '$lib/shared/infrastructure/mock/mockData';

  let overtimes = $state(mockLembur);

  function handleApprove(id: string) {
    overtimes = overtimes.map(o => o.id === id ? { ...o, status: 'disetujui' } : o);
  }

  function handleReject(id: string) {
    overtimes = overtimes.map(o => o.id === id ? { ...o, status: 'ditolak' } : o);
  }
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Kelola Lembur Driver</h1>
    <p>Tinjau dan setujui klaim lembur beserta biaya pengeluaran dari driver operasional.</p>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Driver</th>
            <th>Tanggal</th>
            <th>Jam Lembur</th>
            <th>Total Waktu</th>
            <th>Tarif Per Jam</th>
            <th>Total Klaim</th>
            <th>Alasan / Keterangan</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {#each overtimes as claim}
            <tr>
              <td class="text-bold">{claim.driver_nama}</td>
              <td>{claim.tanggal}</td>
              <td>{claim.jam_mulai} - {claim.jam_selesai}</td>
              <td>{claim.total_jam} Jam</td>
              <td>Rp {claim.biaya_per_jam.toLocaleString('id-ID')}</td>
              <td class="text-bold text-gradient">Rp {claim.total_biaya.toLocaleString('id-ID')}</td>
              <td>{claim.alasan}</td>
              <td>
                <Badge variant={claim.status === 'disetujui' ? 'success' : claim.status === 'diajukan' ? 'warning' : 'danger'}>
                  {claim.status}
                </Badge>
              </td>
              <td>
                {#if claim.status === 'diajukan'}
                  <div class="actions">
                    <button class="btn btn-secondary btn-sm" onclick={() => handleApprove(claim.id)}>Setujui</button>
                    <button class="btn btn-outline btn-sm btn-danger-custom" onclick={() => handleReject(claim.id)}>Tolak</button>
                  </div>
                {:else}
                  <span class="processed-text">Sudah diproses</span>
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
  .text-bold {
    font-weight: 600;
  }
  .actions {
    display: flex;
    gap: 6px;
  }
  .btn-danger-custom {
    color: var(--danger) !important;
    border-color: var(--danger) !important;
  }
  .btn-danger-custom:hover {
    background-color: var(--danger-bg) !important;
  }
  .processed-text {
    font-size: 0.8125rem;
    color: var(--text-muted);
  }
</style>
