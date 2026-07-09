<script lang="ts">
  import { mockBookings } from '$lib/shared/infrastructure/mock/mockData';
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';

  // Logged in user has ID '3'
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

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Unggah Bukti Bayar / Proposal Pendukung</h1>
    <p>Silakan upload bukti pembayaran atau file proposal penugasan untuk mempercepat verifikasi booking Anda.</p>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Kode Booking</th>
            <th>Tujuan</th>
            <th>Tanggal Berangkat</th>
            <th>Status</th>
            <th>File Pendukung / Bukti</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {#each myBookings as b}
            <tr>
              <td class="font-mono text-bold">{b.kode_booking}</td>
              <td class="text-bold">{b.tujuan}</td>
              <td>{b.tanggal_berangkat}</td>
              <td>
                <Badge variant={getBadgeVariant(b.status)} dot>
                  {b.status}
                </Badge>
              </td>
              <td>
                {#if b.bukti_url}
                  <span class="file-uploaded">✅ Terunggah</span>
                {:else}
                  <span class="file-empty">⚠️ Belum Unggah</span>
                {/if}
              </td>
              <td>
                <div class="upload-btn-wrapper">
                  <input type="file" id="file-upload-{b.id}" class="file-input-hidden" />
                  <label for="file-upload-{b.id}" class="btn btn-outline btn-sm">Pilih & Upload</label>
                </div>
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
  .file-uploaded {
    color: var(--success);
    font-size: 0.8125rem;
    font-weight: 500;
  }
  .file-empty {
    color: var(--warning);
    font-size: 0.8125rem;
    font-weight: 500;
  }
  .file-input-hidden {
    position: absolute;
    width: 0;
    height: 0;
    opacity: 0;
  }
  .upload-btn-wrapper {
    position: relative;
    display: inline-block;
  }
</style>
