<script lang="ts">
  import { mockTrayek } from '$lib/shared/infrastructure/mock/mockData';
  import type { Trayek } from '$lib/shared/domain/types';

  let routes = $state(mockTrayek);
  let isModalOpen = $state(false);
  let newRoute: Partial<Trayek> = $state({
    kode: '',
    nama: '',
    asal: 'Surabaya',
    tujuan: '',
    jarak_km: 0,
    estimasi_jam: 1,
    biaya: 0
  });

  function handleAdd(e: Event) {
    e.preventDefault();
    const id = `t${routes.length + 1}`;
    routes = [...routes, { id, ...newRoute } as Trayek];
    isModalOpen = false;
    newRoute = {
      kode: '',
      nama: '',
      asal: 'Surabaya',
      tujuan: '',
      jarak_km: 0,
      estimasi_jam: 1,
      biaya: 0
    };
  }
</script>

<div class="page-container fade-in">
  <div class="page-header-row">
    <div class="page-header">
      <h1>Master Data Trayek / Rute</h1>
      <p>Kelola rute perjalanan operasional beserta estimasi jarak, waktu, dan biaya.</p>
    </div>
    <button class="btn btn-primary" onclick={() => isModalOpen = true}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      Tambah Rute
    </button>
  </div>

  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Kode</th>
            <th>Nama Rute</th>
            <th>Kota Asal</th>
            <th>Kota Tujuan</th>
            <th>Jarak (KM)</th>
            <th>Estimasi (Jam)</th>
            <th>Biaya Operasional</th>
          </tr>
        </thead>
        <tbody>
          {#each routes as route}
            <tr>
              <td class="font-mono text-bold">{route.kode}</td>
              <td>{route.nama}</td>
              <td>{route.asal}</td>
              <td>{route.tujuan}</td>
              <td>{route.jarak_km} KM</td>
              <td>{route.estimasi_jam} Jam</td>
              <td class="text-bold">Rp {route.biaya.toLocaleString('id-ID')}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- ADD ROUTE MODAL -->
{#if isModalOpen}
  <div class="modal-backdrop-custom" onclick={() => isModalOpen = false}>
    <div class="modal-box-custom" onclick={e => e.stopPropagation()}>
      <h3>Tambah Rute Baru</h3>
      <form onsubmit={handleAdd}>
        <div class="form-group">
          <label class="form-label" for="kode">Kode Rute</label>
          <input class="form-input" id="kode" type="text" bind:value={newRoute.kode} placeholder="Contoh: TRY-006" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="nama">Nama Rute</label>
          <input class="form-input" id="nama" type="text" bind:value={newRoute.nama} placeholder="Contoh: Surabaya - Jember" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="asal">Asal</label>
          <input class="form-input" id="asal" type="text" bind:value={newRoute.asal} required />
        </div>
        <div class="form-group">
          <label class="form-label" for="tujuan">Tujuan</label>
          <input class="form-input" id="tujuan" type="text" bind:value={newRoute.tujuan} placeholder="Contoh: Jember" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="jarak">Jarak (KM)</label>
          <input class="form-input" id="jarak" type="number" bind:value={newRoute.jarak_km} required />
        </div>
        <div class="form-group">
          <label class="form-label" for="estimasi">Estimasi Waktu (Jam)</label>
          <input class="form-input" id="estimasi" type="number" step="0.1" bind:value={newRoute.estimasi_jam} required />
        </div>
        <div class="form-group">
          <label class="form-label" for="biaya">Biaya</label>
          <input class="form-input" id="biaya" type="number" bind:value={newRoute.biaya} required />
        </div>
        <div class="modal-actions">
          <button class="btn btn-outline" type="button" onclick={() => isModalOpen = false}>Batal</button>
          <button class="btn btn-primary" type="submit">Simpan</button>
        </div>
      </form>
    </div>
  </div>
{/if}

<style>
  .font-mono {
    font-family: monospace;
  }
  .text-bold {
    font-weight: 600;
  }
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
  .modal-box-custom h3 {
    margin-bottom: 16px;
  }
  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
  }
</style>
