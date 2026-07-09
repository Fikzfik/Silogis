<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockAccounts } from '$lib/shared/infrastructure/mock/mockData';
  import type { Account } from '$lib/shared/domain/types';
  import { slide } from 'svelte/transition';

  interface AccountExtended extends Account {
    foto_profil?: string;
    foto_pendukung1?: string;
    foto_pendukung2?: string;
  }

  let accounts: AccountExtended[] = $state(mockAccounts.map(acc => ({
    ...acc,
    foto_profil: '',
    foto_pendukung1: '',
    foto_pendukung2: ''
  })));

  let activePanel: 'list' | 'add' | 'edit' = $state('list');

  let newAccount = $state({
    nipnik: '',
    nama: '',
    email: '',
    role: 'user' as 'admin' | 'driver' | 'user',
    divisi: '',
    status: 'aktif' as 'aktif' | 'nonaktif',
    foto_profil: '',
    foto_pendukung1: '',
    foto_pendukung2: ''
  });

  let selectedAccount: AccountExtended = $state({
    id: '',
    nipnik: '',
    nama: '',
    email: '',
    role: 'user',
    divisi: '',
    status: 'aktif',
    created_at: '',
    foto_profil: '',
    foto_pendukung1: '',
    foto_pendukung2: ''
  });

  // State arrays for dynamic optional photos row
  let newOptionalPhotos: string[] = $state(['', '']);
  let editOptionalPhotos: string[] = $state(['', '']);
  let lightboxImage: string | null = $state(null);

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

  function triggerFileInput(key: string, target: 'new' | 'edit') {
    const inputId = `file-${key}-${target}`;
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) input.click();
  }

  function handleFileChangeCustom(e: Event, key: 'foto_profil' | 'foto_pendukung1' | 'foto_pendukung2', target: 'new' | 'edit') {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (target === 'new') {
          newAccount[key] = result;
        } else {
          selectedAccount[key] = result;
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  async function removePhoto(key: 'foto_profil' | 'foto_pendukung1' | 'foto_pendukung2', target: 'new' | 'edit') {
    const agreed = await showConfirm(
      "Hapus Foto Utama",
      "Apakah Anda yakin ingin menghapus foto utama profil ini?"
    );
    if (!agreed) return;

    if (target === 'new') {
      newAccount[key] = '';
    } else {
      selectedAccount[key] = '';
    }
    const inputId = `file-${key}-${target}`;
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) input.value = '';
  }

  // Dynamic optional slot handlers
  function addNewOptionalSlot(target: 'new' | 'edit') {
    if (target === 'new') {
      newOptionalPhotos = [...newOptionalPhotos, ''];
    } else {
      editOptionalPhotos = [...editOptionalPhotos, ''];
    }
  }

  function triggerOptionalFileInput(index: number, target: 'new' | 'edit') {
    const inputId = `file-optional-${index}-${target}`;
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) input.click();
  }

  function handleOptionalFileChange(e: Event, index: number, target: 'new' | 'edit') {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (target === 'new') {
          newOptionalPhotos[index] = result;
        } else {
          editOptionalPhotos[index] = result;
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  async function removeOptionalPhoto(index: number, target: 'new' | 'edit') {
    const agreed = await showConfirm(
      "Hapus Dokumen Pendukung",
      `Apakah Anda yakin ingin menghapus foto dokumen pendukung ${index + 1} ini?`
    );
    if (!agreed) return;

    if (target === 'new') {
      newOptionalPhotos[index] = '';
    } else {
      editOptionalPhotos[index] = '';
    }
    const inputId = `file-optional-${index}-${target}`;
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) input.value = '';
  }

  function toggleStatus(id: string) {
    accounts = accounts.map(acc => {
      if (acc.id === id) {
        const newStat = acc.status === 'aktif' ? 'nonaktif' as const : 'aktif' as const;
        showToast(`Akun ${acc.nama} berhasil di-${newStat === 'aktif' ? 'aktifkan' : 'nonaktifkan'}`);
        return {
          ...acc,
          status: newStat
        };
      }
      return acc;
    });
  }

  function handleAdd(e: Event) {
    e.preventDefault();
    const id = `a${accounts.length + 1}`;
    
    // Map dynamic optional photos back to model properties
    newAccount.foto_pendukung1 = newOptionalPhotos[0] || '';
    newAccount.foto_pendukung2 = newOptionalPhotos[1] || '';

    const payload: AccountExtended = {
      id,
      nipnik: newAccount.nipnik,
      nama: newAccount.nama,
      email: newAccount.email,
      role: newAccount.role,
      divisi: newAccount.divisi,
      status: newAccount.status,
      foto_profil: newAccount.foto_profil,
      foto_pendukung1: newAccount.foto_pendukung1,
      foto_pendukung2: newAccount.foto_pendukung2,
      created_at: new Date().toISOString().split('T')[0]
    };

    accounts = [...accounts, payload];
    activePanel = 'list';

    // reset form
    newAccount = {
      nipnik: '',
      nama: '',
      email: '',
      role: 'user',
      divisi: '',
      status: 'aktif',
      foto_profil: '',
      foto_pendukung1: '',
      foto_pendukung2: ''
    };
    newOptionalPhotos = ['', ''];
    showToast("Akun pengguna baru berhasil ditambahkan!");
  }

  function openEditPanel(account: AccountExtended) {
    selectedAccount = { ...account };
    editOptionalPhotos = [
      account.foto_pendukung1 || '',
      account.foto_pendukung2 || ''
    ];
    activePanel = 'edit';
  }

  function handleEdit(e: Event) {
    e.preventDefault();
    selectedAccount.foto_pendukung1 = editOptionalPhotos[0] || '';
    selectedAccount.foto_pendukung2 = editOptionalPhotos[1] || '';

    accounts = accounts.map(a => a.id === selectedAccount.id ? selectedAccount : a);
    activePanel = 'list';
    showToast("Perubahan akun berhasil disimpan!");
  }

  async function handleDelete(id: string) {
    const agreed = await showConfirm(
      "Hapus Akun Pengguna",
      "Apakah Anda yakin ingin menghapus akun pengguna ini secara permanen?"
    );
    if (agreed) {
      accounts = accounts.filter(a => a.id !== id);
      showToast("Akun pengguna berhasil dihapus!");
    }
  }
</script>

<div class="page-container fade-in">
  <div class="page-header-row">
    <div class="page-header">
      <h1>Manajemen Akun Pengguna</h1>
      <p>Kelola hak akses, status, divisi, dan dokumen identitas pengguna di dalam sistem SILOGIS Unair.</p>
    </div>
    <button class="btn btn-primary" onclick={() => activePanel = 'add'}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      Tambah Akun
    </button>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Foto</th>
            <th>NIP / NIK</th>
            <th>Nama Lengkap</th>
            <th>Email</th>
            <th>Role</th>
            <th>Unit / Divisi</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {#each accounts as acc}
            <tr>
              <td>
                <div class="avatar-cell" onclick={() => lightboxImage = acc.foto_profil || '/static/logo_unair.png'} role="button" tabindex="0" onkeydown={(e) => { if (e.key === 'Enter') lightboxImage = acc.foto_profil || '/static/logo_unair.png' }}>
                  {#if acc.foto_profil}
                    <img src={acc.foto_profil} alt="Avatar" class="table-avatar-img" />
                  {:else}
                    <div class="table-avatar-placeholder">
                      {acc.nama.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase()}
                    </div>
                  {/if}
                </div>
              </td>
              <td class="font-mono text-bold">{acc.nipnik}</td>
              <td class="text-bold">{acc.nama}</td>
              <td>{acc.email}</td>
              <td class="capitalize">
                <Badge variant={acc.role === 'admin' ? 'info' : acc.role === 'driver' ? 'success' : 'secondary'}>
                  {acc.role}
                </Badge>
              </td>
              <td>{acc.divisi || '-'}</td>
              <td>
                <button class="status-badge-toggle" onclick={() => toggleStatus(acc.id)} title="Klik untuk mengubah status">
                  <Badge variant={acc.status === 'aktif' ? 'success' : 'danger'}>
                    {acc.status}
                  </Badge>
                </button>
              </td>
              <td>
                <div class="action-buttons">
                  <button class="btn-icon edit-action" onclick={() => openEditPanel(acc)} title="Edit">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button class="btn-icon delete-action" onclick={() => handleDelete(acc.id)} title="Hapus">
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
          <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/>
        </svg>
      </div>
      <div class="header-text-box">
        <h2>Tambah Akun Pengguna</h2>
        <p>Hubungkan data pegawai baru ke sistem booking kendaraan</p>
      </div>
    </div>
  </div>

  <div class="card form-container-card">
    <form onsubmit={handleAdd}>
      <div class="split-form-grid">
        <!-- LEFT COLUMN -->
        <div class="form-col">
          <div class="form-group">
            <label class="form-label" for="add-nip">NIP / NIK</label>
            <input class="form-input" id="add-nip" type="text" bind:value={newAccount.nipnik} placeholder="Masukkan NIP atau NIK" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="add-nama">Nama Lengkap</label>
            <input class="form-input" id="add-nama" type="text" bind:value={newAccount.nama} placeholder="Masukkan Nama Lengkap" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="add-email">Alamat Email</label>
            <input class="form-input" id="add-email" type="email" bind:value={newAccount.email} placeholder="Contoh: user@unair.ac.id" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="add-role">Hak Akses (Role)</label>
            <select class="form-select" id="add-role" bind:value={newAccount.role} required>
              <option value="user">User / Pemohon</option>
              <option value="driver">Driver / Pengemudi</option>
              <option value="admin">Admin Aplikasi</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="add-divisi">Unit Kerja / Divisi</label>
            <input class="form-input" id="add-divisi" type="text" bind:value={newAccount.divisi} placeholder="Contoh: FEB, DSI, FISIP" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="add-status">Status Akun</label>
            <select class="form-select" id="add-status" bind:value={newAccount.status} required>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </div>
        </div>

        <!-- RIGHT COLUMN -->
        <div class="form-col border-left-col">
          <!-- CUSTOM PHOTO UPLOADER GRID -->
          <div class="photo-upload-section">
            <span class="form-label">Foto Profil & Identitas</span>
            
            <!-- MAIN PHOTO BOX -->
            <div class="main-photo-uploader" onclick={() => triggerFileInput('foto_profil', 'new')}>
              {#if newAccount.foto_profil}
                <img src={newAccount.foto_profil} alt="Foto Profil" class="uploaded-main-image" />
                <button class="remove-photo-badge" onclick={(e) => { e.stopPropagation(); removePhoto('foto_profil', 'new'); }} type="button">×</button>
              {:else}
                <div class="uploader-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 16l-4-4-4 4"/>
                    <line x1="12" y1="12" x2="12" y2="21"/>
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                    <polyline points="16 16 12 12 8 16"/>
                  </svg>
                  <span class="placeholder-text">Drop avatar here, or <strong>browse</strong></span>
                  <span class="placeholder-sub">Supports JPG, PNG (Profile Photo)</span>
                </div>
              {/if}
            </div>
            <input 
              type="file" 
              id="file-foto_profil-new" 
              style="display: none;" 
              accept="image/*" 
              onchange={(e) => handleFileChangeCustom(e, 'foto_profil', 'new')} 
            />

            <!-- OPTIONAL PHOTOS ROW -->
            <div class="optional-photos-row">
              {#each newOptionalPhotos as photo, index}
                <div class="thumbnail-wrapper">
                  {#if photo}
                    <!-- svelte-ignore a11y_click_events_have_key_events -->
                    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
                    <div 
                      class="optional-photo-thumbnail has-photo" 
                      onclick={() => lightboxImage = photo} 
                      role="button"
                      tabindex="0"
                    >
                      <img src={photo} alt="Pendukung {index + 1}" />
                      <button class="remove-thumb-badge" onclick={(e) => { e.stopPropagation(); removeOptionalPhoto(index, 'new'); }} type="button">×</button>
                    </div>
                  {:else}
                    <button class="add-optional-btn" onclick={() => triggerOptionalFileInput(index, 'new')} type="button">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21 15 16 10 5 21"/>
                      </svg>
                    </button>
                  {/if}
                  <input 
                    type="file" 
                    id="file-optional-{index}-new" 
                    style="display: none;" 
                    accept="image/*" 
                    onchange={(e) => handleOptionalFileChange(e, index, 'new')} 
                  />
                </div>
              {/each}

              <!-- Add slot button -->
              <button class="add-new-slot-btn" onclick={() => addNewOptionalSlot('new')} type="button" title="Tambah slot dokumen">
                <span class="plus-icon">+</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-actions-wrapper">
        <button class="btn btn-outline" type="button" onclick={() => activePanel = 'list'}>Batal</button>
        <button class="btn btn-primary" type="submit">Simpan Akun</button>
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
        <h2>Edit Detail Akun</h2>
        <p>Ubah hak akses atau lengkapi dokumen lampiran akun pengguna</p>
      </div>
    </div>
  </div>

  <div class="card form-container-card">
    <form onsubmit={handleEdit}>
      <div class="split-form-grid">
        <!-- LEFT COLUMN -->
        <div class="form-col">
          <div class="form-group">
            <label class="form-label" for="edit-nip">NIP / NIK</label>
            <input class="form-input" id="edit-nip" type="text" bind:value={selectedAccount.nipnik} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-nama">Nama Lengkap</label>
            <input class="form-input" id="edit-nama" type="text" bind:value={selectedAccount.nama} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-email">Alamat Email</label>
            <input class="form-input" id="edit-email" type="email" bind:value={selectedAccount.email} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-role">Hak Akses (Role)</label>
            <select class="form-select" id="edit-role" bind:value={selectedAccount.role} required>
              <option value="user">User / Pemohon</option>
              <option value="driver">Driver / Pengemudi</option>
              <option value="admin">Admin Aplikasi</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-divisi">Unit Kerja / Divisi</label>
            <input class="form-input" id="edit-divisi" type="text" bind:value={selectedAccount.divisi} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-status">Status Akun</label>
            <select class="form-select" id="edit-status" bind:value={selectedAccount.status} required>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </div>
        </div>

        <!-- RIGHT COLUMN -->
        <div class="form-col border-left-col">
          <!-- CUSTOM PHOTO UPLOADER GRID -->
          <div class="photo-upload-section">
            <span class="form-label">Foto Profil & Identitas</span>
            
            <!-- MAIN PHOTO BOX -->
            <div class="main-photo-uploader" onclick={() => triggerFileInput('foto_profil', 'edit')}>
              {#if selectedAccount.foto_profil}
                <img src={selectedAccount.foto_profil} alt="Foto Profil" class="uploaded-main-image" />
                <button class="remove-photo-badge" onclick={(e) => { e.stopPropagation(); removePhoto('foto_profil', 'edit'); }} type="button">×</button>
              {:else}
                <div class="uploader-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 16l-4-4-4 4"/>
                    <line x1="12" y1="12" x2="12" y2="21"/>
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                    <polyline points="16 16 12 12 8 16"/>
                  </svg>
                  <span class="placeholder-text">Drop avatar here, or <strong>browse</strong></span>
                  <span class="placeholder-sub">Supports JPG, PNG (Profile Photo)</span>
                </div>
              {/if}
            </div>
            <input 
              type="file" 
              id="file-foto_profil-edit" 
              style="display: none;" 
              accept="image/*" 
              onchange={(e) => handleFileChangeCustom(e, 'foto_profil', 'edit')} 
            />

            <!-- OPTIONAL PHOTOS ROW -->
            <div class="optional-photos-row">
              {#each editOptionalPhotos as photo, index}
                <div class="thumbnail-wrapper">
                  {#if photo}
                    <!-- svelte-ignore a11y_click_events_have_key_events -->
                    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
                    <div 
                      class="optional-photo-thumbnail has-photo" 
                      onclick={() => lightboxImage = photo} 
                      role="button"
                      tabindex="0"
                    >
                      <img src={photo} alt="Pendukung {index + 1}" />
                      <button class="remove-thumb-badge" onclick={(e) => { e.stopPropagation(); removeOptionalPhoto(index, 'edit'); }} type="button">×</button>
                    </div>
                  {:else}
                    <button class="add-optional-btn" onclick={() => triggerOptionalFileInput(index, 'edit')} type="button">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21 15 16 10 5 21"/>
                      </svg>
                    </button>
                  {/if}
                  <input 
                    type="file" 
                    id="file-optional-{index}-edit" 
                    style="display: none;" 
                    accept="image/*" 
                    onchange={(e) => handleOptionalFileChange(e, index, 'edit')} 
                  />
                </div>
              {/each}

              <!-- Add slot button -->
              <button class="add-new-slot-btn" onclick={() => addNewOptionalSlot('edit')} type="button" title="Tambah slot dokumen">
                <span class="plus-icon">+</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-actions-wrapper">
        <button class="btn btn-outline" type="button" onclick={() => activePanel = 'list'}>Batal</button>
        <button class="btn btn-primary" type="submit">Simpan Perubahan</button>
      </div>
    </form>
  </div>
</div>

{#if lightboxImage}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="lightbox-backdrop" onclick={() => lightboxImage = null}>
    <div class="lightbox-container" onclick={(e) => e.stopPropagation()}>
      <img src={lightboxImage} alt="Preview Foto" class="lightbox-img" />
      <button class="lightbox-close-btn" onclick={() => lightboxImage = null}>×</button>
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
  .capitalize {
    text-transform: capitalize;
  }
  .action-buttons {
    display: flex;
    gap: 6px;
  }

  .avatar-cell {
    cursor: pointer;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    overflow: hidden;
    background: #f1f5f9;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--border-color);
    transition: transform var(--transition-fast);
  }

  .avatar-cell:hover {
    transform: scale(1.05);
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

  .status-badge-toggle {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    transition: transform var(--transition-fast);
  }

  .status-badge-toggle:hover {
    transform: scale(1.05);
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

  /* Form Layout */
  .split-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }

  .form-col {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .border-left-col {
    border-left: 1px solid var(--border-color);
    padding-left: 32px;
  }

  /* Custom photo uploader styles */
  .photo-upload-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 8px;
  }

  .main-photo-uploader {
    position: relative;
    width: 100%;
    height: 180px;
    border-radius: var(--radius-md);
    border: 2px dashed #cbd5e1;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    cursor: pointer;
    transition: border-color var(--transition-fast), background var(--transition-fast);
  }

  .main-photo-uploader:hover {
    border-color: var(--primary);
    background: var(--bg-primary);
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
    gap: 8px;
    text-align: center;
    padding: 20px;
  }

  .placeholder-text {
    font-size: 0.875rem;
    color: var(--text-secondary);
  }

  .placeholder-text strong {
    color: var(--primary);
  }

  .placeholder-sub {
    font-size: 0.75rem;
    color: var(--text-muted);
  }

  .remove-photo-badge, .remove-thumb-badge {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: rgba(15, 23, 42, 0.75);
    color: #ffffff;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 14px;
    font-weight: 700;
    line-height: 1;
    transition: background var(--transition-fast);
    z-index: 5;
  }

  .remove-photo-badge:hover, .remove-thumb-badge:hover {
    background: rgba(239, 68, 68, 0.9);
  }

  .optional-photos-row {
    display: flex;
    gap: 12px;
    margin-top: 4px;
  }

  .optional-photo-thumbnail {
    position: relative;
    width: 76px;
    height: 76px;
    border-radius: var(--radius-sm);
    overflow: hidden;
    border: 1px solid var(--border-color);
  }

  .optional-photo-thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .add-optional-btn {
    width: 76px;
    height: 76px;
    border-radius: var(--radius-sm);
    border: 2px dashed #cbd5e1;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #64748b;
    transition: all var(--transition-fast);
  }

  .add-optional-btn:hover {
    border-color: var(--primary);
    color: var(--primary);
    background: var(--bg-primary);
  }

  .add-optional-btn svg {
    color: #94a3b8;
    transition: color var(--transition-fast);
  }

  .add-optional-btn:hover svg {
    color: var(--primary);
  }

  /* Plus slot button */
  .add-new-slot-btn {
    width: 76px;
    height: 76px;
    border-radius: var(--radius-sm);
    border: 1px dashed var(--border-color);
    background: var(--bg-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: var(--text-secondary);
    transition: all var(--transition-fast);
  }

  .add-new-slot-btn:hover {
    background: #e2e8f0;
    color: var(--primary);
    border-color: var(--primary-light);
  }

  .add-new-slot-btn .plus-icon {
    font-size: 1.75rem;
    font-weight: 400;
  }

  .thumbnail-wrapper {
    position: relative;
  }

  /* Lightbox Styles */
  .lightbox-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(15, 23, 42, 0.75);
    backdrop-filter: blur(4px);
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .lightbox-container {
    position: relative;
    max-width: 90%;
    max-height: 85%;
    background: #ffffff;
    border-radius: var(--radius-lg);
    padding: 10px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    animation: lightboxScaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .lightbox-img {
    max-width: 100%;
    max-height: 75vh;
    object-fit: contain;
    border-radius: var(--radius-md);
  }

  .lightbox-close-btn {
    position: absolute;
    top: -12px;
    right: -12px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #ffffff;
    border: 1px solid var(--border-color);
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    color: var(--text-primary);
    font-size: 1.25rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .lightbox-close-btn:hover {
    background: #f1f5f9;
    color: var(--danger);
    transform: scale(1.05);
  }

  @keyframes lightboxScaleIn {
    from {
      transform: scale(0.95);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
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

  .panel-actions-wrapper {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 24px;
    border-top: 1px solid var(--border-color);
    padding-top: 16px;
  }

  @media (max-width: 800px) {
    .split-form-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }
    .border-left-col {
      border-left: none;
      padding-left: 0;
      border-top: 1px solid var(--border-color);
      padding-top: 16px;
    }
    .slide-up-panel {
      padding: 16px;
    }
  }
</style>
