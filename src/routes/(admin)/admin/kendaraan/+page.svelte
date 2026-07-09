<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockKendaraan } from '$lib/shared/infrastructure/mock/mockData';
  import type { Kendaraan } from '$lib/shared/domain/types';

  let vehicles = $state(mockKendaraan);
  let activePanel: 'list' | 'add' | 'edit' = $state('list');

  let newVehicle: Partial<Kendaraan> = $state({
    nama: '',
    kategori: 'Mobil',
    lokasi: '',
    hari_disewa: [],
    fasilitas: [],
    harga_unair: 0,
    harga_non_unair: 0,
    kapasitas: 1,
    deskripsi: '',
    nopol: '',
    no_bpkb: '',
    tahun: new Date().getFullYear(),
    no_mesin: '',
    no_rangka: '',
    status: 'tersedia',
    foto_utama: '',
    foto_pendukung1: '',
    foto_pendukung2: ''
  });

  let selectedVehicle: Kendaraan = $state({
    id: '',
    nama: '',
    kategori: 'Mobil',
    lokasi: '',
    hari_disewa: [],
    fasilitas: [],
    harga_unair: 0,
    harga_non_unair: 0,
    kapasitas: 1,
    deskripsi: '',
    nopol: '',
    no_bpkb: '',
    tahun: new Date().getFullYear(),
    no_mesin: '',
    no_rangka: '',
    status: 'tersedia',
    foto_utama: '',
    foto_pendukung1: '',
    foto_pendukung2: ''
  });

  const listHari = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];
  const listFasilitas = ['AC', 'WiFi', 'Lcd Proyektor', 'Konsumsi', 'Km / Wc', 'Tv', 'Musik', 'Karaoke'];
  const listKategori = ['Mobil', 'Minibus', 'Bus Medium', 'Big Bus', 'Sepeda Motor'];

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

  // State arrays for dynamic optional photos row
  let newOptionalPhotos: string[] = $state(['', '']);
  let editOptionalPhotos: string[] = $state(['', '']);
  let lightboxImage: string | null = $state(null);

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

  function toggleArrayValue(arr: string[] | undefined, val: string): string[] {
    const list = arr || [];
    if (list.includes(val)) return list.filter(x => x !== val);
    return [...list, val];
  }

  function triggerFileInput(key: string, target: 'new' | 'edit') {
    const inputId = `file-${key}-${target}`;
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) input.click();
  }

  function handleFileChangeCustom(e: Event, key: 'foto_utama' | 'foto_pendukung1' | 'foto_pendukung2', target: 'new' | 'edit') {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (target === 'new') {
          newVehicle[key] = result;
        } else {
          selectedVehicle[key] = result;
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  async function removePhoto(key: 'foto_utama' | 'foto_pendukung1' | 'foto_pendukung2', target: 'new' | 'edit') {
    const agreed = await showConfirm(
      "Hapus Foto Utama",
      "Apakah Anda yakin ingin menghapus foto utama kendaraan ini?"
    );
    if (!agreed) return;

    if (target === 'new') {
      newVehicle[key] = '';
    } else {
      selectedVehicle[key] = '';
    }
    // Clear input element value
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
      "Hapus Foto Pendukung",
      `Apakah Anda yakin ingin menghapus foto pendukung ${index + 1} kendaraan ini?`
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

  function handleAdd(e: Event) {
    e.preventDefault();
    const id = `k${vehicles.length + 1}`;
    // Map dynamic optional photos back to model properties
    newVehicle.foto_pendukung1 = newOptionalPhotos[0] || '';
    newVehicle.foto_pendukung2 = newOptionalPhotos[1] || '';
    
    vehicles = [...vehicles, { id, ...newVehicle } as Kendaraan];
    activePanel = 'list';
    
    // reset form
    newVehicle = {
      nama: '',
      kategori: 'Mobil',
      lokasi: '',
      hari_disewa: [],
      fasilitas: [],
      harga_unair: 0,
      harga_non_unair: 0,
      kapasitas: 1,
      deskripsi: '',
      nopol: '',
      no_bpkb: '',
      tahun: new Date().getFullYear(),
      no_mesin: '',
      no_rangka: '',
      status: 'tersedia',
      foto_utama: '',
      foto_pendukung1: '',
      foto_pendukung2: ''
    };
    newOptionalPhotos = ['', '']; // Reset optional list
    showToast("Kendaraan baru berhasil ditambahkan!");
  }

  function openEditPanel(vehicle: Kendaraan) {
    selectedVehicle = { ...vehicle };
    // Initialize edit optional list
    editOptionalPhotos = [
      vehicle.foto_pendukung1 || '',
      vehicle.foto_pendukung2 || ''
    ];
    activePanel = 'edit';
  }

  function handleEdit(e: Event) {
    e.preventDefault();
    // Map dynamic optional photos back to selectedVehicle
    selectedVehicle.foto_pendukung1 = editOptionalPhotos[0] || '';
    selectedVehicle.foto_pendukung2 = editOptionalPhotos[1] || '';
    
    vehicles = vehicles.map(v => v.id === selectedVehicle.id ? selectedVehicle : v);
    activePanel = 'list';
    showToast("Perubahan kendaraan berhasil disimpan!");
  }

  async function handleDelete(id: string) {
    const agreed = await showConfirm(
      "Hapus Kendaraan",
      "Apakah Anda yakin ingin menghapus data kendaraan ini secara permanen?"
    );
    if (agreed) {
      vehicles = vehicles.filter(v => v.id !== id);
      showToast("Kendaraan berhasil dihapus!");
    }
  }
</script>

<div class="page-container fade-in">
  <div class="page-header-row">
    <div class="page-header">
      <h1>Master Data Kendaraan</h1>
      <p>Kelola dan sinkronkan atribut data armada kendaraan yang siap dihubungkan ke Backend API.</p>
    </div>
    <button class="btn btn-primary" onclick={() => activePanel = 'add'}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      Tambah Kendaraan
    </button>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>No. Polisi</th>
            <th>Nama Kendaraan</th>
            <th>Kategori</th>
            <th>Lokasi</th>
            <th>Kapasitas</th>
            <th>Tarif Unair</th>
            <th>Tarif Non-Unair</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {#each vehicles as vehicle}
            <tr>
              <td class="font-mono text-bold">{vehicle.nopol}</td>
              <td class="text-bold">{vehicle.nama}</td>
              <td><span class="category-tag">{vehicle.kategori}</span></td>
              <td class="capitalize">{vehicle.lokasi}</td>
              <td>{vehicle.kapasitas} Kursi</td>
              <td class="text-bold">Rp {vehicle.harga_unair.toLocaleString('id-ID')}</td>
              <td class="text-bold text-muted">Rp {vehicle.harga_non_unair.toLocaleString('id-ID')}</td>
              <td>
                <Badge variant={vehicle.status === 'tersedia' ? 'success' : vehicle.status === 'digunakan' ? 'info' : 'danger'}>
                  {vehicle.status}
                </Badge>
              </td>
              <td>
                <div class="action-buttons">
                  <button class="btn-icon" onclick={() => openEditPanel(vehicle)} title="Edit">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button class="btn-icon delete-action" onclick={() => handleDelete(vehicle.id)} title="Hapus">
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
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#004b87" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </div>
      <div class="header-text-box">
        <h2>Tambah Kendaraan Baru</h2>
        <p>Welcome to Aplikasi Booking Unair</p>
      </div>
    </div>
  </div>

  <div class="card form-container-card">
    <form onsubmit={handleAdd}>
      <div class="split-form-grid">
        <!-- LEFT COLUMN -->
        <div class="form-col">
          <div class="form-group">
            <label class="form-label" for="nama">Nama</label>
            <input class="form-input" id="nama" type="text" bind:value={newVehicle.nama} placeholder="Hiace commuter plat merah" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="kategori">Kategori</label>
            <select class="form-select" id="kategori" bind:value={newVehicle.kategori} required>
              {#each listKategori as cat}
                <option value={cat}>{cat}</option>
              {/each}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="lokasi">Lokasi</label>
            <input class="form-input" id="lokasi" type="text" bind:value={newVehicle.lokasi} placeholder="kampus c" required />
          </div>

          <div class="form-group">
            <label class="form-label">Hari yang disewakan</label>
            <div class="checkbox-list-grid">
              {#each listHari as hari}
                <label class="check-label-item">
                  <input type="checkbox" checked={newVehicle.hari_disewa?.includes(hari)} onchange={() => newVehicle.hari_disewa = toggleArrayValue(newVehicle.hari_disewa, hari)} />
                  <span class="capitalize">{hari}</span>
                </label>
              {/each}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Fasilitas</label>
            <div class="checkbox-list-grid two-col">
              {#each listFasilitas as fas}
                <label class="check-label-item">
                  <input type="checkbox" checked={newVehicle.fasilitas?.includes(fas)} onchange={() => newVehicle.fasilitas = toggleArrayValue(newVehicle.fasilitas, fas)} />
                  <span>{fas}</span>
                </label>
              {/each}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="harga_unair">Harga Unair</label>
            <input class="form-input" id="harga_unair" type="number" bind:value={newVehicle.harga_unair} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="harga_non_unair">Harga Non Unair</label>
            <input class="form-input" id="harga_non_unair" type="number" bind:value={newVehicle.harga_non_unair} required />
          </div>
        </div>

        <!-- RIGHT COLUMN -->
        <div class="form-col border-left-col">
          <!-- CUSTOM PHOTO UPLOADER GRID -->
          <div class="photo-upload-section">
            <span class="form-label">Foto Kendaraan</span>
            
            <!-- MAIN PHOTO BOX -->
            <div class="main-photo-uploader" onclick={() => triggerFileInput('foto_utama', 'new')}>
              {#if newVehicle.foto_utama}
                <img src={newVehicle.foto_utama} alt="Foto Utama" class="uploaded-main-image" />
                <button class="remove-photo-badge" onclick={(e) => { e.stopPropagation(); removePhoto('foto_utama', 'new'); }} type="button">×</button>
              {:else}
                <div class="uploader-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 16l-4-4-4 4"/>
                    <line x1="12" y1="12" x2="12" y2="21"/>
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                    <polyline points="16 16 12 12 8 16"/>
                  </svg>
                  <span class="placeholder-text">Drop your image here, or <strong>browse</strong></span>
                  <span class="placeholder-sub">Supports JPG, PNG, JPEG (Main)</span>
                </div>
              {/if}
            </div>
            <input 
              type="file" 
              id="file-foto_utama-new" 
              style="display: none;" 
              accept="image/*" 
              onchange={(e) => handleFileChangeCustom(e, 'foto_utama', 'new')} 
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
              <button class="add-new-slot-btn" onclick={() => addNewOptionalSlot('new')} type="button" title="Tambah slot foto">
                <span class="plus-icon">+</span>
              </button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="kapasitas">Kapasitas</label>
            <input class="form-input" id="kapasitas" type="number" bind:value={newVehicle.kapasitas} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="deskripsi">Deskripsi Singkat</label>
            <textarea class="form-textarea" id="deskripsi" bind:value={newVehicle.deskripsi} placeholder="Minibus" rows="2" required></textarea>
          </div>

          <div class="form-group">
            <label class="form-label" for="nopol">No Polisi</label>
            <input class="form-input" id="nopol" type="text" bind:value={newVehicle.nopol} placeholder="L 7568 AP" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="no_bpkb">No Bpkb</label>
            <input class="form-input" id="no_bpkb" type="text" bind:value={newVehicle.no_bpkb} placeholder="1234" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="tahun">Tahun</label>
            <input class="form-input" id="tahun" type="number" bind:value={newVehicle.tahun} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="no_mesin">No Mesin</label>
            <input class="form-input" id="no_mesin" type="text" bind:value={newVehicle.no_mesin} placeholder="708765" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="no_rangka">No Rangka</label>
            <input class="form-input" id="no_rangka" type="text" bind:value={newVehicle.no_rangka} placeholder="12233" required />
          </div>
        </div>
      </div>

      <div class="panel-actions-wrapper">
        <button class="btn btn-outline" type="button" onclick={() => activePanel = 'list'}>Batal</button>
        <button class="btn btn-primary" type="submit">Tambah Kendaraan</button>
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
        <h2>Edit Detail Kendaraan</h2>
        <p>Welcome to Aplikasi Booking Unair</p>
      </div>
    </div>
  </div>

  <div class="card form-container-card">
    <form onsubmit={handleEdit}>
      <div class="split-form-grid">
        <!-- LEFT COLUMN -->
        <div class="form-col">
          <div class="form-group">
            <label class="form-label" for="edit-nama">Nama</label>
            <input class="form-input" id="edit-nama" type="text" bind:value={selectedVehicle.nama} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-kategori">Kategori</label>
            <select class="form-select" id="edit-kategori" bind:value={selectedVehicle.kategori} required>
              {#each listKategori as cat}
                <option value={cat}>{cat}</option>
              {/each}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-lokasi">Lokasi</label>
            <input class="form-input" id="edit-lokasi" type="text" bind:value={selectedVehicle.lokasi} required />
          </div>

          <div class="form-group">
            <label class="form-label">Hari yang disewakan</label>
            <div class="checkbox-list-grid">
              {#each listHari as hari}
                <label class="check-label-item">
                  <input type="checkbox" checked={selectedVehicle.hari_disewa?.includes(hari)} onchange={() => selectedVehicle.hari_disewa = toggleArrayValue(selectedVehicle.hari_disewa, hari)} />
                  <span class="capitalize">{hari}</span>
                </label>
              {/each}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Fasilitas</label>
            <div class="checkbox-list-grid two-col">
              {#each listFasilitas as fas}
                <label class="check-label-item">
                  <input type="checkbox" checked={selectedVehicle.fasilitas?.includes(fas)} onchange={() => selectedVehicle.fasilitas = toggleArrayValue(selectedVehicle.fasilitas, fas)} />
                  <span>{fas}</span>
                </label>
              {/each}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-harga_unair">Harga Unair</label>
            <input class="form-input" id="edit-harga_unair" type="number" bind:value={selectedVehicle.harga_unair} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-harga_non_unair">Harga Non Unair</label>
            <input class="form-input" id="edit-harga_non_unair" type="number" bind:value={selectedVehicle.harga_non_unair} required />
          </div>
        </div>

        <!-- RIGHT COLUMN -->
        <div class="form-col border-left-col">
          <!-- CUSTOM PHOTO UPLOADER GRID -->
          <div class="photo-upload-section">
            <span class="form-label">Foto Kendaraan</span>
            
            <!-- MAIN PHOTO BOX -->
            <div class="main-photo-uploader" onclick={() => triggerFileInput('foto_utama', 'edit')}>
              {#if selectedVehicle.foto_utama}
                <img src={selectedVehicle.foto_utama} alt="Foto Utama" class="uploaded-main-image" />
                <button class="remove-photo-badge" onclick={(e) => { e.stopPropagation(); removePhoto('foto_utama', 'edit'); }} type="button">×</button>
              {:else}
                <div class="uploader-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 16l-4-4-4 4"/>
                    <line x1="12" y1="12" x2="12" y2="21"/>
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                    <polyline points="16 16 12 12 8 16"/>
                  </svg>
                  <span class="placeholder-text">Drop your image here, or <strong>browse</strong></span>
                  <span class="placeholder-sub">Supports JPG, PNG, JPEG (Main)</span>
                </div>
              {/if}
            </div>
            <input 
              type="file" 
              id="file-foto_utama-edit" 
              style="display: none;" 
              accept="image/*" 
              onchange={(e) => handleFileChangeCustom(e, 'foto_utama', 'edit')} 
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
              <button class="add-new-slot-btn" onclick={() => addNewOptionalSlot('edit')} type="button" title="Tambah slot foto">
                <span class="plus-icon">+</span>
              </button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-kapasitas">Kapasitas</label>
            <input class="form-input" id="edit-kapasitas" type="number" bind:value={selectedVehicle.kapasitas} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-deskripsi">Deskripsi Singkat</label>
            <textarea class="form-textarea" id="edit-deskripsi" bind:value={selectedVehicle.deskripsi} rows="2" required></textarea>
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-nopol">No Polisi</label>
            <input class="form-input" id="edit-nopol" type="text" bind:value={selectedVehicle.nopol} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-no_bpkb">No Bpkb</label>
            <input class="form-input" id="edit-no_bpkb" type="text" bind:value={selectedVehicle.no_bpkb} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-tahun">Tahun</label>
            <input class="form-input" id="edit-tahun" type="number" bind:value={selectedVehicle.tahun} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-no_mesin">No Mesin</label>
            <input class="form-input" id="edit-no_mesin" type="text" bind:value={selectedVehicle.no_mesin} required />
          </div>

          <div class="form-group">
            <label class="form-label" for="edit-no_rangka">No Rangka</label>
            <input class="form-input" id="edit-no_rangka" type="text" bind:value={selectedVehicle.no_rangka} required />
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
  .delete-action:hover {
    background: var(--danger-bg) !important;
    color: var(--danger) !important;
    border-color: var(--danger-border) !important;
  }
  
  .category-tag {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--primary);
    background: var(--primary-glow);
    padding: 3px 8px;
    border-radius: 6px;
  }

  /* Slide-up panel in red boundary area (only main content) */
  .slide-up-panel {
    position: fixed;
    top: var(--navbar-height);
    bottom: 0;
    right: 0;
    left: var(--sidebar-width);
    background: #f0f4f8; /* Match global background color */
    z-index: 85;
    padding: 28px 32px;
    box-sizing: border-box;
    overflow-y: auto;
    /* Soft slowmotion cubic bezier slide-up transition without transparency */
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

  /* Checkbox Grid Styles */
  .checkbox-list-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 10px;
    margin-top: 6px;
    background: var(--bg-secondary);
    padding: 12px;
    border-radius: var(--radius-md);
    border: 1px solid var(--border-color);
  }

  .checkbox-list-grid.two-col {
    grid-template-columns: 1fr 1fr;
  }

  .check-label-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.875rem;
    color: var(--text-secondary);
    cursor: pointer;
  }

  .check-label-item input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: var(--primary);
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
