<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';

  interface Kernet {
    id: string;
    nama_kernet: string;
    photo?: string;
    nama_bank: string;
    no_rekening: string;
  }

  let kernets: Kernet[] = $state([
    { 
      id: 'k1', 
      nama_kernet: 'Agung susilo', 
      photo: '/static/logo_unair.png', 
      nama_bank: 'Bank Mandiri', 
      no_rekening: '13231564634564' 
    },
    { 
      id: 'k2', 
      nama_kernet: 'Slamet Riyadi', 
      photo: '', 
      nama_bank: 'Bank BRI', 
      no_rekening: '9876543210' 
    }
  ]);

  let activePanel: 'list' | 'add' | 'edit' = $state('list');

  let newKernet = $state({
    nama_kernet: '',
    photo: '',
    nama_bank: '',
    no_rekening: ''
  });

  let selectedKernet: Kernet = $state({
    id: '',
    nama_kernet: '',
    photo: '',
    nama_bank: '',
    no_rekening: ''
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

  function triggerFileInput(target: 'new' | 'edit') {
    const inputId = `file-photo-${target}`;
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) input.click();
  }

  function handleFileChange(e: Event, target: 'new' | 'edit') {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (target === 'new') {
          newKernet.photo = result;
        } else {
          selectedKernet.photo = result;
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  function handleAdd(e: Event) {
    e.preventDefault();
    const id = `k${kernets.length + 1}`;
    kernets = [...kernets, { id, ...newKernet } as Kernet];
    activePanel = 'list';
    newKernet = {
      nama_kernet: '',
      photo: '',
      nama_bank: '',
      no_rekening: ''
    };
    showToast("Kernet baru berhasil ditambahkan!");
  }

  function openEditPanel(kernet: Kernet) {
    selectedKernet = { ...kernet };
    activePanel = 'edit';
  }

  function handleEdit(e: Event) {
    e.preventDefault();
    kernets = kernets.map(k => k.id === selectedKernet.id ? selectedKernet : k);
    activePanel = 'list';
    showToast("Perubahan kernet berhasil disimpan!");
  }

  async function handleDelete(id: string) {
    const agreed = await showConfirm(
      "Hapus Kernet",
      "Apakah Anda yakin ingin menghapus data kernet ini secara permanen?"
    );
    if (agreed) {
      kernets = kernets.filter(k => k.id !== id);
      showToast("Kernet berhasil dihapus!");
      if (activePanel === 'edit') {
        activePanel = 'list';
      }
    }
  }
</script>

<div class="page-container fade-in">
  <div class="page-header-row">
    <div class="page-header">
      <h1>Master Data Kernet (Asisten Pengemudi)</h1>
      <p>Kelola data asisten pengemudi, nomor rekening, dan foto identitas armada.</p>
    </div>
    <button class="btn btn-primary" onclick={() => activePanel = 'add'}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      Tambah Kernet
    </button>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Foto</th>
            <th>Nama Lengkap</th>
            <th>Bank & Nomor Rekening</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {#each kernets as kernet}
            <tr>
              <td>
                <div class="avatar-cell">
                  {#if kernet.photo}
                    <img src={kernet.photo} alt="Kernet" class="table-avatar-img" />
                  {:else}
                    <div class="table-avatar-placeholder">
                      {kernet.nama_kernet.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase()}
                    </div>
                  {/if}
                </div>
              </td>
              <td class="text-bold">{kernet.nama_kernet}</td>
              <td>{kernet.nama_bank} - <span class="font-mono">{kernet.no_rekening}</span></td>
              <td>
                <div class="action-buttons">
                  <button class="btn-icon" onclick={() => openEditPanel(kernet)} title="Edit">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button class="btn-icon delete-action" onclick={() => handleDelete(kernet.id)} title="Hapus">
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

<!-- SLIDE UP ADD PANEL -->
<div class="slide-up-panel" class:open={activePanel === 'add'}>
  <div class="panel-header-card">
    <button class="back-btn" onclick={() => activePanel = 'list'} type="button">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12,19 5,12 12,5"/>
      </svg>
      Kembali ke Daftar
    </button>
    <div class="panel-header-info">
      <div class="header-icon-box">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </div>
      <div class="header-text-box">
        <h2>Tambah Kernet Baru</h2>
        <p>Welcome to Aplikasi Booking Unair</p>
      </div>
    </div>
  </div>

  <div class="card form-container-card">
    <form onsubmit={handleAdd}>
      <div style="max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
        <div class="form-group">
          <label class="form-label" for="add-nama">Nama Kernet</label>
          <input class="form-input" id="add-nama" type="text" bind:value={newKernet.nama_kernet} placeholder="Contoh: Agung susilo" required />
        </div>

        <div class="form-group photo-upload-group">
          <label class="form-label">Foto</label>
          <div class="main-photo-uploader" onclick={() => triggerFileInput('new')}>
            {#if newKernet.photo}
              <img src={newKernet.photo} alt="Preview" class="uploaded-main-image" />
              <button class="remove-photo-badge" onclick={(e) => { e.stopPropagation(); newKernet.photo = ''; }} type="button">×</button>
            {:else}
              <div class="uploader-placeholder">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#004b87" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 16l-4-4-4 4"/>
                  <line x1="12" y1="12" x2="12" y2="21"/>
                  <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                  <polyline points="16 16 12 12 8 16"/>
                </svg>
                <span class="placeholder-text">Klik untuk **mengunggah foto**</span>
                <span class="placeholder-sub">Maksimal 2 MB (JPG, PNG)</span>
              </div>
            {/if}
          </div>
          <input type="file" id="file-photo-new" style="display: none;" accept="image/*" onchange={(e) => handleFileChange(e, 'new')} />
        </div>

        <div class="form-group">
          <label class="form-label" for="add-bank">Nama Bank</label>
          <input class="form-input" id="add-bank" type="text" bind:value={newKernet.nama_bank} placeholder="Contoh: Bank Mandiri" required />
        </div>

        <div class="form-group">
          <label class="form-label" for="add-rekening">Nomor Rekening</label>
          <input class="form-input" id="add-rekening" type="text" bind:value={newKernet.no_rekening} placeholder="Contoh: 13231564634564" required />
        </div>
      </div>

      <div class="panel-actions-wrapper" style="margin-top: 32px;">
        <button class="btn btn-outline" type="button" onclick={() => activePanel = 'list'}>Batal</button>
        <button class="btn" type="submit" style="background: #10b981; color: white; border: none; padding: 10px 24px;">Submit</button>
      </div>
    </form>
  </div>
</div>

<!-- SLIDE UP EDIT PANEL -->
<div class="slide-up-panel" class:open={activePanel === 'edit'}>
  <div class="panel-header-card">
    <button class="back-btn" onclick={() => activePanel = 'list'} type="button">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12,19 5,12 12,5"/>
      </svg>
      Kembali ke Daftar
    </button>
    <div class="panel-header-info">
      <div class="header-icon-box">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2">
          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
          <path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/>
        </svg>
      </div>
      <div class="header-text-box">
        <h2>Edit Kernet</h2>
        <p>Welcome to Aplikasi Booking Unair</p>
      </div>
    </div>
  </div>

  <div class="card form-container-card">
    <form onsubmit={handleEdit}>
      <div style="max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
        <div class="form-group">
          <label class="form-label" for="edit-nama">Nama Kernet</label>
          <input class="form-input" id="edit-nama" type="text" bind:value={selectedKernet.nama_kernet} required />
        </div>

        <div class="form-group photo-upload-group">
          <label class="form-label">Foto</label>
          <div class="main-photo-uploader" onclick={() => triggerFileInput('edit')}>
            {#if selectedKernet.photo}
              <img src={selectedKernet.photo} alt="Preview" class="uploaded-main-image" />
              <button class="remove-photo-badge" onclick={(e) => { e.stopPropagation(); selectedKernet.photo = ''; }} type="button">×</button>
            {:else}
              <div class="uploader-placeholder">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#004b87" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 16l-4-4-4 4"/>
                  <line x1="12" y1="12" x2="12" y2="21"/>
                  <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                  <polyline points="16 16 12 12 8 16"/>
                </svg>
                <span class="placeholder-text">Klik untuk **mengunggah foto**</span>
                <span class="placeholder-sub">Maksimal 2 MB (JPG, PNG)</span>
              </div>
            {/if}
          </div>
          <input type="file" id="file-photo-edit" style="display: none;" accept="image/*" onchange={(e) => handleFileChange(e, 'edit')} />
        </div>

        <div class="form-group">
          <label class="form-label" for="edit-bank">Nama Bank</label>
          <input class="form-input" id="edit-bank" type="text" bind:value={selectedKernet.nama_bank} required />
        </div>

        <div class="form-group">
          <label class="form-label" for="edit-rekening">Nomor Rekening</label>
          <input class="form-input" id="edit-rekening" type="text" bind:value={selectedKernet.no_rekening} required />
        </div>
      </div>

      <div class="panel-actions-wrapper" style="margin-top: 32px;">
        <button class="btn btn-outline" type="button" onclick={() => activePanel = 'list'}>Batal</button>
        <button class="btn" type="submit" style="background: #10b981; color: white; border: none; padding: 10px 24px;">Submit</button>
      </div>
    </form>
  </div>
</div>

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
  .page-container {
    position: relative;
    overflow: hidden;
  }

  .page-header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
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

  .avatar-cell {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    overflow: hidden;
    background: #f1f5f9;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--border-color);
  }

  .table-avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .table-avatar-placeholder {
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--text-muted);
  }

  .delete-action:hover {
    background: var(--danger-bg) !important;
    color: var(--danger) !important;
    border-color: var(--danger-border) !important;
  }

  /* Slide-up panel in red boundary area (only main content) */
  .slide-up-panel {
    position: fixed;
    top: var(--navbar-height);
    bottom: 0;
    right: 0;
    left: var(--sidebar-width);
    background: #f0f4f8;
    z-index: 85;
    padding: 28px 32px;
    box-sizing: border-box;
    overflow-y: auto;
    transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), left var(--transition-normal);
    transform: translateY(100%);
    pointer-events: none;
  }

  .slide-up-panel.open {
    transform: translateY(0);
    pointer-events: auto;
  }

  /* Handle dynamic left offset syncing with sidebar animation */
  :global(.main-content.collapsed) .slide-up-panel {
    left: var(--sidebar-collapsed-width);
  }

  /* Header Card styling matching mockup */
  .panel-header-card {
    background: #ffffff;
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    padding: 20px;
    margin-bottom: 24px;
    box-shadow: var(--shadow-sm);
  }

  .back-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: none;
    border: none;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--primary);
    cursor: pointer;
    margin-bottom: 16px;
    padding: 0;
    transition: color var(--transition-fast);
  }

  .back-btn:hover {
    color: var(--primary-light);
  }

  .panel-header-info {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .header-icon-box {
    width: 48px;
    height: 48px;
    border-radius: var(--radius-md);
    background: var(--primary-glow);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .header-text-box h2 {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
  }

  .header-text-box p {
    font-size: 0.8125rem;
    color: var(--text-muted);
    margin: 2px 0 0 0;
  }

  .form-container-card {
    margin-bottom: 32px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
  }

  .btn-sm {
    padding: 6px 16px !important;
    font-size: 0.8125rem !important;
    height: auto !important;
  }

  /* Confirm Dialog Styles */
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

  /* Toast Notification Styles */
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

  .panel-actions-wrapper {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 24px;
    border-top: 1px solid var(--border-color);
    padding-top: 16px;
  }

  /* Custom photo uploader styles to match kendaraan */
  .photo-upload-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .main-photo-uploader {
    position: relative;
    width: 100%;
    height: 140px; /* slightly shorter than kendaraan to fit forms */
    border-radius: 12px;
    border: 2px dashed #cbd5e1;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    cursor: pointer;
    transition: border-color var(--transition-fast, 0.2s), background var(--transition-fast, 0.2s);
    box-sizing: border-box;
  }

  .main-photo-uploader:hover {
    border-color: #004b87;
    background: #f8fafc;
  }

  .uploaded-main-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .uploader-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    text-align: center;
    padding: 10px;
  }

  .placeholder-text {
    font-size: 0.8rem;
    color: #475569;
  }

  .placeholder-text :global(strong) {
    color: #004b87;
  }

  .placeholder-sub {
    font-size: 0.7rem;
    color: #64748b;
  }

  .remove-photo-badge {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: rgba(15, 23, 42, 0.75);
    color: #ffffff;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 13px;
    font-weight: 700;
    line-height: 1;
    transition: background var(--transition-fast, 0.2s);
    z-index: 5;
  }

  .remove-photo-badge:hover {
    background: rgba(239, 68, 68, 0.9);
  }

  @media (max-width: 800px) {
    .slide-up-panel {
      padding: 16px;
    }
  }
</style>
