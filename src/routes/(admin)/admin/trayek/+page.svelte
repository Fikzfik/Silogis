<script lang="ts">
  import { mockTrayek } from '$lib/shared/infrastructure/mock/mockData';
  import type { Trayek } from '$lib/shared/domain/types';

  let routes: Trayek[] = $state(mockTrayek);
  let activePanel: 'list' | 'add' | 'edit' = $state('list');

  let newRoute: Partial<Trayek> = $state({
    jurusan: '',
    harga: '',
    kota_tujuan: '',
    harga_mobil: '',
    lembur_mobil: '',
    harga_bus_kecil: '',
    lembur_bus_kecil: '',
    harga_bus_besar: '',
    lembur_bus_besar: '',
    kernet_bus_kecil: '',
    kernet_bus_kecil_lembur: '',
    kernet_bus_besar: '',
    kernet_bus_besar_lembur: ''
  });

  let selectedRoute: Trayek = $state({
    id: '',
    jurusan: '',
    harga: '',
    kota_tujuan: '',
    harga_mobil: '',
    lembur_mobil: '',
    harga_bus_kecil: '',
    lembur_bus_kecil: '',
    harga_bus_besar: '',
    lembur_bus_besar: '',
    kernet_bus_kecil: '',
    kernet_bus_kecil_lembur: '',
    kernet_bus_besar: '',
    kernet_bus_besar_lembur: ''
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
    const id = `t${routes.length + 1}`;
    routes = [...routes, { id, ...newRoute } as Trayek];
    activePanel = 'list';
    newRoute = {
      jurusan: '',
      harga: '',
      kota_tujuan: '',
      harga_mobil: '',
      lembur_mobil: '',
      harga_bus_kecil: '',
      lembur_bus_kecil: '',
      harga_bus_besar: '',
      lembur_bus_besar: '',
      kernet_bus_kecil: '',
      kernet_bus_kecil_lembur: '',
      kernet_bus_besar: '',
      kernet_bus_besar_lembur: ''
    };
    showToast("Trayek baru berhasil ditambahkan!");
  }

  function openEditPanel(route: Trayek) {
    selectedRoute = { ...route };
    activePanel = 'edit';
  }

  function handleEdit(e: Event) {
    e.preventDefault();
    routes = routes.map(r => r.id === selectedRoute.id ? selectedRoute : r);
    activePanel = 'list';
    showToast("Perubahan trayek berhasil disimpan!");
  }

  async function handleDelete(id: string) {
    const agreed = await showConfirm(
      "Hapus Trayek",
      "Apakah Anda yakin ingin menghapus data trayek ini secara permanen?"
    );
    if (agreed) {
      routes = routes.filter(r => r.id !== id);
      showToast("Trayek berhasil dihapus!");
      if (activePanel === 'edit') {
        activePanel = 'list';
      }
    }
  }
</script>

<div class="page-container fade-in">
  <div class="page-header-row">
    <div class="page-header">
      <h1>Data Trayek</h1>
      <p>Welcome to Aplikasi Booking Unair</p>
    </div>
    <button class="btn btn-primary" onclick={() => activePanel = 'add'}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      Tambah Trayek
    </button>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th style="width: 50px;">No</th>
            <th>Jurusan</th>
            <th>Tarif BBM</th>
            <th>Kota Tujuan</th>
            <th>Tarif Mobil</th>
            <th>Tarif Bus Kecil & Kernet</th>
            <th>Tarif Bus Besar & Kernet</th>
            <th style="width: 90px;">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {#each routes as route, index}
            <tr>
              <td>{index + 1}</td>
              <td class="text-bold">{route.jurusan}</td>
              <td>Rp {route.harga}</td>
              <td style="max-width: 220px; white-space: normal; line-height: 1.4; color: var(--text-secondary); font-size: 0.8125rem;">{route.kota_tujuan}</td>
              
              <!-- Mobil -->
              <td>
                <div class="rate-group-cell">
                  <div class="rate-subgroup">
                    <div class="rate-value-row">
                      <span class="rate-label">Sewa:</span>
                      <span class="val-sewa">{route.harga_mobil ? `Rp ${Number(route.harga_mobil).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                    <div class="rate-value-row">
                      <span class="rate-label">Lembur:</span>
                      <span class="val-lembur">{route.lembur_mobil ? `Rp ${Number(route.lembur_mobil).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                  </div>
                </div>
              </td>
              
              <!-- Bus Kecil & Kernet -->
              <td>
                <div class="rate-group-cell">
                  <div class="rate-subgroup">
                    <div class="rate-title-label">Sopir Bus Kecil</div>
                    <div class="rate-value-row">
                      <span class="rate-label">Sewa:</span>
                      <span class="val-sewa">{route.harga_bus_kecil ? `Rp ${Number(route.harga_bus_kecil).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                    <div class="rate-value-row">
                      <span class="rate-label">Lembur:</span>
                      <span class="val-lembur">{route.lembur_bus_kecil ? `Rp ${Number(route.lembur_bus_kecil).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                  </div>
                  <div class="rate-subgroup kernet-sub">
                    <div class="rate-title-label kernet-label">Kernet Bus Kecil</div>
                    <div class="rate-value-row">
                      <span class="rate-label">Sewa:</span>
                      <span class="val-sewa">{route.kernet_bus_kecil ? `Rp ${Number(route.kernet_bus_kecil).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                    <div class="rate-value-row">
                      <span class="rate-label">Lembur:</span>
                      <span class="val-lembur">{route.kernet_bus_kecil_lembur ? `Rp ${Number(route.kernet_bus_kecil_lembur).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                  </div>
                </div>
              </td>
              
              <!-- Bus Besar & Kernet -->
              <td>
                <div class="rate-group-cell">
                  <div class="rate-subgroup">
                    <div class="rate-title-label">Sopir Bus Besar</div>
                    <div class="rate-value-row">
                      <span class="rate-label">Sewa:</span>
                      <span class="val-sewa">{route.harga_bus_besar ? `Rp ${Number(route.harga_bus_besar).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                    <div class="rate-value-row">
                      <span class="rate-label">Lembur:</span>
                      <span class="val-lembur">{route.lembur_bus_besar ? `Rp ${Number(route.lembur_bus_besar).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                  </div>
                  <div class="rate-subgroup kernet-sub">
                    <div class="rate-title-label kernet-label">Kernet Bus Besar</div>
                    <div class="rate-value-row">
                      <span class="rate-label">Sewa:</span>
                      <span class="val-sewa">{route.kernet_bus_besar ? `Rp ${Number(route.kernet_bus_besar).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                    <div class="rate-value-row">
                      <span class="rate-label">Lembur:</span>
                      <span class="val-lembur">{route.kernet_bus_besar_lembur ? `Rp ${Number(route.kernet_bus_besar_lembur).toLocaleString('id-ID')}` : '-'}</span>
                    </div>
                  </div>
                </div>
              </td>

              <td>
                <div class="action-buttons">
                  <button class="btn-icon edit-action" onclick={() => openEditPanel(route)} title="Edit">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button class="btn-icon delete-action" onclick={() => handleDelete(route.id)} title="Hapus">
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
        <h2>Tambah Trayek Baru</h2>
        <p>Tambah data trayek operasional baru dengan tarif lengkap</p>
      </div>
    </div>
  </div>

  <div class="card form-container-card">
    <form onsubmit={handleAdd}>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="add-jurusan">Jurusan</label>
          <input class="form-input" id="add-jurusan" type="text" bind:value={newRoute.jurusan} placeholder="Contoh: Trayek D" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="add-harga">Tarif BBM</label>
          <input class="form-input" id="add-harga" type="text" bind:value={newRoute.harga} placeholder="Contoh: 250.000" required />
        </div>
      </div>

      <div class="form-group" style="margin-bottom: 20px;">
        <label class="form-label" for="add-tujuan">Kota Tujuan</label>
        <textarea class="form-input" id="add-tujuan" rows="2" bind:value={newRoute.kota_tujuan} placeholder="Contoh: Blitar, Jember, Lumajang..." required></textarea>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <div class="form-group">
          <label class="form-label" for="add-hm">Tarif Harga Mobil</label>
          <input class="form-input" id="add-hm" type="text" bind:value={newRoute.harga_mobil} placeholder="Contoh: 250000" />
        </div>
        <div class="form-group">
          <label class="form-label" for="add-lm">Tarif Lembur Mobil</label>
          <input class="form-input" id="add-lm" type="text" bind:value={newRoute.lembur_mobil} placeholder="Contoh: 125000" />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="add-hbk">Tarif Harga Bus Kecil/Medium</label>
          <input class="form-input" id="add-hbk" type="text" bind:value={newRoute.harga_bus_kecil} placeholder="Contoh: 500000" />
        </div>
        <div class="form-group">
          <label class="form-label" for="add-lbk">Tarif Lembur Bus Kecil/Medium</label>
          <input class="form-input" id="add-lbk" type="text" bind:value={newRoute.lembur_bus_kecil} placeholder="Contoh: 150000" />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="add-hbb">Tarif Harga Bus Besar</label>
          <input class="form-input" id="add-hbb" type="text" bind:value={newRoute.harga_bus_besar} placeholder="Contoh: 850000" />
        </div>
        <div class="form-group">
          <label class="form-label" for="add-lbb">Tarif Lembur Bus Besar</label>
          <input class="form-input" id="add-lbb" type="text" bind:value={newRoute.lembur_bus_besar} placeholder="Contoh: 175000" />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="add-hkk">Tarif Harga Kernet Bus Kecil/Medium</label>
          <input class="form-input" id="add-hkk" type="text" bind:value={newRoute.kernet_bus_kecil} placeholder="Contoh: 150000" />
        </div>
        <div class="form-group">
          <label class="form-label" for="add-lkk">Tarif Lembur Kernet Bus Kecil/Medium</label>
          <input class="form-input" id="add-lkk" type="text" bind:value={newRoute.kernet_bus_kecil_lembur} placeholder="Contoh: 25000" />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="add-hkb">Tarif Harga Kernet Bus Besar</label>
          <input class="form-input" id="add-hkb" type="text" bind:value={newRoute.kernet_bus_besar} placeholder="Contoh: 200000" />
        </div>
        <div class="form-group">
          <label class="form-label" for="add-lkb">Tarif Lembur Kernet Bus Besar</label>
          <input class="form-input" id="add-lkb" type="text" bind:value={newRoute.kernet_bus_besar_lembur} placeholder="Contoh: 30000" />
        </div>
      </div>

      <div class="panel-actions-wrapper" style="margin-top: 32px;">
        <button class="btn btn-outline" type="button" onclick={() => activePanel = 'list'}>Batal</button>
        <button class="btn btn-primary" type="submit">Simpan Trayek</button>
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
        <h2>Edit Trayek</h2>
        <p>Ubah detail tarif trayek operasional</p>
      </div>
    </div>
  </div>

  <div class="card form-container-card">
    <form onsubmit={handleEdit}>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="edit-jurusan">Jurusan</label>
          <input class="form-input" id="edit-jurusan" type="text" bind:value={selectedRoute.jurusan} required />
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-harga">Tarif BBM</label>
          <input class="form-input" id="edit-harga" type="text" bind:value={selectedRoute.harga} required />
        </div>
      </div>

      <div class="form-group" style="margin-bottom: 20px;">
        <label class="form-label" for="edit-tujuan">Kota Tujuan</label>
        <textarea class="form-input" id="edit-tujuan" rows="2" bind:value={selectedRoute.kota_tujuan} required></textarea>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <div class="form-group">
          <label class="form-label" for="edit-hm">Tarif Harga Mobil</label>
          <input class="form-input" id="edit-hm" type="text" bind:value={selectedRoute.harga_mobil} />
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-lm">Tarif Lembur Mobil</label>
          <input class="form-input" id="edit-lm" type="text" bind:value={selectedRoute.lembur_mobil} />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="edit-hbk">Tarif Harga Bus Kecil/Medium</label>
          <input class="form-input" id="edit-hbk" type="text" bind:value={selectedRoute.harga_bus_kecil} />
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-lbk">Tarif Lembur Bus Kecil/Medium</label>
          <input class="form-input" id="edit-lbk" type="text" bind:value={selectedRoute.lembur_bus_kecil} />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="edit-hbb">Tarif Harga Bus Besar</label>
          <input class="form-input" id="edit-hbb" type="text" bind:value={selectedRoute.harga_bus_besar} />
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-lbb">Tarif Lembur Bus Besar</label>
          <input class="form-input" id="edit-lbb" type="text" bind:value={selectedRoute.lembur_bus_besar} />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="edit-hkk">Tarif Harga Kernet Bus Kecil/Medium</label>
          <input class="form-input" id="edit-hkk" type="text" bind:value={selectedRoute.kernet_bus_kecil} />
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-lkk">Tarif Lembur Kernet Bus Kecil/Medium</label>
          <input class="form-input" id="edit-lkk" type="text" bind:value={selectedRoute.kernet_bus_kecil_lembur} />
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
        <div class="form-group">
          <label class="form-label" for="edit-hkb">Tarif Harga Kernet Bus Besar</label>
          <input class="form-input" id="edit-hkb" type="text" bind:value={selectedRoute.kernet_bus_besar} />
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-lkb">Tarif Lembur Kernet Bus Besar</label>
          <input class="form-input" id="edit-lkb" type="text" bind:value={selectedRoute.kernet_bus_besar_lembur} />
        </div>
      </div>

      <div class="panel-actions-wrapper" style="margin-top: 32px;">
        <button class="btn btn-outline" type="button" onclick={() => activePanel = 'list'}>Batal</button>
        <button class="btn btn-primary" type="submit">Simpan Perubahan</button>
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

  /* Combined rates layout for trayek table */
  .rate-group-cell {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 160px;
    box-sizing: border-box;
  }

  .rate-subgroup {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 6px 8px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .rate-subgroup.kernet-sub {
    background: #f0fdf4;
    border-color: #dcfce7;
    margin-top: 2px;
  }

  .rate-title-label {
    font-size: 0.625rem;
    font-weight: 800;
    text-transform: uppercase;
    color: #64748b;
    margin-bottom: 2px;
    letter-spacing: 0.03em;
    border-bottom: 1px solid #f1f5f9;
    padding-bottom: 2px;
  }

  .rate-title-label.kernet-label {
    color: #166534;
    border-bottom-color: #e8f5e9;
  }

  .rate-value-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
  }

  .rate-label {
    font-size: 0.6875rem;
    color: #64748b;
  }

  .val-sewa {
    font-size: 0.75rem;
    font-weight: 700;
    color: #0f172a;
  }

  .val-lembur {
    font-size: 0.75rem;
    font-weight: 600;
    color: #475569;
  }

  @media (max-width: 800px) {
    .slide-up-panel {
      padding: 16px;
    }
  }
</style>
