<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockLembur } from '$lib/shared/infrastructure/mock/mockData';
  import type { Lembur } from '$lib/shared/domain/types';

  let overtimes = $state(mockLembur.filter(l => l.driver_id === 'd1'));
  let isAddModalOpen = $state(false);

  let claimDate = $state('');
  let startTime = $state('');
  let endTime = $state('');
  let reason = $state('');

  function handleSubmitClaim(e: Event) {
    e.preventDefault();
    const totalHours = 2; // simplified
    const fee = 50000;
    const totalCost = totalHours * fee;
    
    const newClaim: Lembur = {
      id: `l${overtimes.length + 1}`,
      driver_id: 'd1',
      driver_nama: 'Budi Santoso',
      booking_id: 'b1',
      tanggal: claimDate,
      jam_mulai: startTime,
      jam_selesai: endTime,
      total_jam: totalHours,
      biaya_per_jam: fee,
      total_biaya: totalCost,
      alasan: reason,
      status: 'diajukan'
    };

    overtimes = [...overtimes, newClaim];
    isAddModalOpen = false;
  }
</script>

<div class="page-container fade-in">
  <div class="page-header-row">
    <div class="page-header">
      <h1>Klaim Lembur Saya</h1>
      <p>Ajukan dan tinjau status klaim lembur dari tugas mengemudi di luar jam kerja reguler.</p>
    </div>
    <button class="btn btn-primary" onclick={() => isAddModalOpen = true}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      Ajukan Lembur
    </button>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Jam Mulai</th>
            <th>Jam Selesai</th>
            <th>Total Jam</th>
            <th>Total Klaim</th>
            <th>Keterangan / Alasan</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {#each overtimes as claim}
            <tr>
              <td>{claim.tanggal}</td>
              <td>{claim.jam_mulai}</td>
              <td>{claim.jam_selesai}</td>
              <td>{claim.total_jam} Jam</td>
              <td class="text-bold">Rp {claim.total_biaya.toLocaleString('id-ID')}</td>
              <td>{claim.alasan}</td>
              <td>
                <Badge variant={claim.status === 'disetujui' ? 'success' : claim.status === 'diajukan' ? 'warning' : 'danger'}>
                  {claim.status}
                </Badge>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- CLAIM MODAL -->
{#if isAddModalOpen}
  <div class="modal-backdrop-custom" onclick={() => isAddModalOpen = false}>
    <div class="modal-box-custom" onclick={e => e.stopPropagation()}>
      <h3>Ajukan Lembur Perjalanan</h3>
      <form onsubmit={handleSubmitClaim}>
        <div class="form-group">
          <label class="form-label" for="date">Tanggal</label>
          <input class="form-input" id="date" type="date" bind:value={claimDate} required />
        </div>
        <div class="form-group">
          <label class="form-label" for="start">Jam Mulai</label>
          <input class="form-input" id="start" type="time" bind:value={startTime} required />
        </div>
        <div class="form-group">
          <label class="form-label" for="end">Jam Selesai</label>
          <input class="form-input" id="end" type="time" bind:value={endTime} required />
        </div>
        <div class="form-group">
          <label class="form-label" for="reason">Alasan Lembur</label>
          <textarea class="form-textarea" id="reason" bind:value={reason} placeholder="Ketik alasan mengapa tugas memerlukan lembur..." required></textarea>
        </div>
        <div class="modal-actions">
          <button class="btn btn-outline" type="button" onclick={() => isAddModalOpen = false}>Batal</button>
          <button class="btn btn-primary" type="submit">Ajukan Klaim</button>
        </div>
      </form>
    </div>
  </div>
{/if}

<style>
  .text-bold { font-weight: 600; }
  .modal-backdrop-custom {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  .modal-box-custom {
    background: white;
    padding: 24px;
    border-radius: 12px;
    width: 100%;
    max-width: 450px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  }
  .modal-box-custom h3 { margin-bottom: 16px; }
  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
  }
</style>
