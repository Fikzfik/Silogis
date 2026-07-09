<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';

  interface Driver {
    id: string;
    nip: string;
    nama: string;
    telepon: string;
    sim: string;
    status: 'tersedia' | 'bertugas' | 'cuti';
  }

  let drivers: Driver[] = $state([
    { id: 'd1', nip: '198801232015041001', nama: 'Budi Santoso', telepon: '081234567890', sim: 'SIM B1 Umum', status: 'tersedia' },
    { id: 'd2', nip: '198505122012121002', nama: 'Joko Widodo', telepon: '082134567891', sim: 'SIM B2 Umum', status: 'bertugas' },
    { id: 'd3', nip: '199011302018081003', nama: 'Supardi', telepon: '087734567892', sim: 'SIM A', status: 'cuti' },
    { id: 'd4', nip: '199204152020011004', nama: 'Ahmad Dahlan', telepon: '089934567893', sim: 'SIM B1 Umum', status: 'tersedia' }
  ]);

  let isModalOpen = $state(false);
  let newDriver = $state({
    nip: '',
    nama: '',
    telepon: '',
    sim: 'SIM B1 Umum',
    status: 'tersedia'
  });

  // Toast notification state
  let toast = $state({
    show: false,
    message: '',
    type: 'success'
  });

  let toastTimeout: number;
  function showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
    clearTimeout(toastTimeout);
    toast = { show: true, message, type };
    toastTimeout = setTimeout(() => {
      toast.show = false;
    }, 3000) as unknown as number;
  }

  // Custom confirm dialog state
  let confirmDialog = $state({
    open: false,
    title: '',
    message: '',
    onConfirm: () => {},
    onCancel: () => {}
  });

  function showConfirm(title: string, message: string): Promise<boolean> {
    return new Promise((resolve) => {
      confirmDialog = {
        open: true,
        title,
        message,
        onConfirm: () => {
          confirmDialog.open = false;
          resolve(true);
        },
        onCancel: () => {
          confirmDialog.open = false;
          resolve(false);
        }
      };
    });
  }

  function handleAdd(e: Event) {
    e.preventDefault();
    const id = `d${drivers.length + 1}`;
    drivers = [...drivers, { id, ...newDriver } as Driver];
    isModalOpen = false;
    newDriver = {
      nip: '',
      nama: '',
      telepon: '',
      sim: 'SIM B1 Umum',
      status: 'tersedia'
    };
    showToast("Driver baru berhasil ditambahkan!");
  }

  async function handleDelete(id: string) {
    const agreed = await showConfirm(
      "Hapus Driver",
      "Apakah Anda yakin ingin menghapus data driver ini secara permanen?"
    );
    if (agreed) {
      drivers = drivers.filter(d => d.id !== id);
      showToast("Driver berhasil dihapus!");
    }
  }
</script>

<div class="page-container fade-in">
  <div class="page-header-row">
    <div class="page-header">
      <h1>Master Data Driver (Pengemudi)</h1>
      <p>Kelola data personal, nomor SIM, status penugasan, dan informasi kontak pengemudi armada.</p>
    </div>
    <button class="btn btn-primary" onclick={() => isModalOpen = true}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      Tambah Driver
    </button>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>NIP / NIK</th>
            <th>Nama Lengkap</th>
            <th>No. Telepon</th>
            <th>Tipe SIM</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {#each drivers as driver}
            <tr>
              <td class="font-mono text-bold">{driver.nip}</td>
              <td class="text-bold">{driver.nama}</td>
              <td>{driver.telepon}</td>
              <td><span class="badge-sim">{driver.sim}</span></td>
              <td>
                <Badge variant={driver.status === 'tersedia' ? 'success' : driver.status === 'bertugas' ? 'info' : 'danger'}>
                  {driver.status}
                </Badge>
              </td>
              <td>
                <div class="action-buttons">
                  <button class="btn-icon delete-action" onclick={() => handleDelete(driver.id)} title="Hapus">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- ADD MODAL -->
{#if isModalOpen}
  <div class="modal-backdrop-custom" onclick={() => isModalOpen = false}>
    <div class="modal-box-custom" onclick={e => e.stopPropagation()}>
      <h3>Tambah Driver Baru</h3>
      <form onsubmit={handleAdd}>
        <div class="form-group">
          <label class="form-label" for="nip">NIP / NIK</label>
          <input class="form-input" id="nip" type="text" bind:value={newDriver.nip} placeholder="Masukkan NIP atau NIK" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="nama">Nama Lengkap</label>
          <input class="form-input" id="nama" type="text" bind:value={newDriver.nama} placeholder="Masukkan Nama Lengkap" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="telepon">No. Telepon</label>
          <input class="form-input" id="telepon" type="text" bind:value={newDriver.telepon} placeholder="Contoh: 081234567890" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="sim">Tipe SIM</label>
          <select class="form-select" id="sim" bind:value={newDriver.sim} required>
            <option value="SIM A">SIM A</option>
            <option value="SIM B1 Umum">SIM B1 Umum</option>
            <option value="SIM B2 Umum">SIM B2 Umum</option>
          </select>
        </div>
        <div class="modal-actions">
          <button class="btn btn-outline" type="button" onclick={() => isModalOpen = false}>Batal</button>
          <button class="btn btn-primary" type="submit">Simpan</button>
        </div>
      </form>
    </div>
  </div>
{/if}

{#if confirmDialog.open}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="confirm-backdrop" onclick={confirmDialog.onCancel}>
    <div class="confirm-box" onclick={(e) => e.stopPropagation()}>
      <div class="confirm-header">
        <div class="confirm-alert-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <h3>{confirmDialog.title}</h3>
      </div>
      <div class="confirm-body">
        <p>{confirmDialog.message}</p>
      </div>
      <div class="confirm-footer">
        <button class="btn btn-outline btn-sm" onclick={confirmDialog.onCancel} type="button">Batal</button>
        <button class="btn btn-danger btn-sm" onclick={confirmDialog.onConfirm} type="button">Hapus</button>
      </div>
    </div>
  </div>
{/if}

{#if toast.show}
  <div class="toast-notification toast-{toast.type}">
    <div class="toast-icon">
      {#if toast.type === 'success'}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      {/if}
    </div>
    <span class="toast-message">{toast.message}</span>
  </div>
{/if}

<style>
  .badge-sim {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--primary);
    background: var(--primary-glow);
    padding: 3px 8px;
    border-radius: 6px;
  }
  .font-mono {
    font-family: monospace;
    font-size: 0.875rem;
  }
  .text-bold {
    font-weight: 600;
  }
  .action-buttons {
    display: flex;
    gap: 6px;
  }
  .delete-action:hover {
    background: var(--danger-bg) !important;
    color: var(--danger) !important;
    border-color: var(--danger-border) !important;
  }

  /* Custom Confirm Dialog Styles */
  .confirm-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(15, 23, 42, 0.4);
    backdrop-filter: blur(4px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .confirm-box {
    background: #ffffff;
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-lg);
    width: 100%;
    max-width: 400px;
    padding: 24px;
    animation: confirmScaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .confirm-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }

  .confirm-header h3 {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--text-primary);
  }

  .confirm-alert-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #fef2f2;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .confirm-body p {
    margin: 0 0 20px 0;
    font-size: 0.875rem;
    color: var(--text-secondary);
    line-height: 1.5;
  }

  .confirm-footer {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }

  .btn-danger {
    background: var(--danger) !important;
    color: #ffffff !important;
    border-color: var(--danger) !important;
  }

  .btn-danger:hover {
    background: #dc2626 !important;
  }

  .btn-sm {
    padding: 6px 16px !important;
    font-size: 0.8125rem !important;
    height: auto !important;
  }

  @keyframes confirmScaleIn {
    from {
      transform: scale(0.95);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
  /* Custom Toast Notification Styles */
  .toast-notification {
    position: fixed;
    top: 24px;
    right: 24px;
    background: #ffffff;
    border-radius: var(--radius-md);
    border-left: 4px solid #10b981;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    padding: 16px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 1100;
    animation: toastSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .toast-icon {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #ecfdf5;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .toast-message {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  @keyframes toastSlideIn {
    from {
      transform: translateY(-20px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
</style>
