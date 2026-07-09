<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockKendaraan } from '$lib/shared/infrastructure/mock/mockData';

  let vehicles = $state(mockKendaraan);

  function getVehicleStatusVariant(status: string) {
    switch (status) {
      case 'tersedia':   return 'success';
      case 'digunakan':   return 'info';
      case 'maintenance': return 'danger';
      default:            return 'default';
    }
  }
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Daftar Armada & Fasilitas</h1>
    <p>Lihat berbagai pilihan kendaraan operasional Universitas Airlangga beserta spesifikasi dan kapasitas kursi.</p>
  </div>

  <div class="vehicle-grid">
    {#each vehicles as vehicle}
      <div class="card vehicle-card">
        <div class="card-image-placeholder">
          🚗
        </div>
        <div class="card-body-custom">
          <div class="card-badge-row">
            <Badge variant={getVehicleStatusVariant(vehicle.status)}>
              {vehicle.status}
            </Badge>
            <span class="seat-badge">👤 {vehicle.kapasitas} Kursi</span>
          </div>
          <h3 class="vehicle-title">{vehicle.nama}</h3>
          <span class="nopol-tag">{vehicle.nopol}</span>
          
          <div class="spec-list">
            <div class="spec-item">
              <span class="label">Kategori:</span>
              <span class="value capitalize">{vehicle.kategori}</span>
            </div>
            <div class="spec-item">
              <span class="label">Lokasi:</span>
              <span class="value capitalize">{vehicle.lokasi}</span>
            </div>
            <div class="spec-item">
              <span class="label">Tarif Unair:</span>
              <span class="value text-bold">Rp {vehicle.harga_unair.toLocaleString('id-ID')}</span>
            </div>
          </div>

          <div class="facilities-section">
            <span class="section-label">Fasilitas:</span>
            <div class="facilities-tags">
              {#each vehicle.fasilitas || [] as f}
                <span class="facility-tag">{f}</span>
              {/each}
            </div>
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .vehicle-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
  }
  .vehicle-card {
    padding: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .card-image-placeholder {
    height: 150px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3.5rem;
    color: white;
  }
  .card-body-custom {
    padding: 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .card-badge-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }
  .seat-badge {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-secondary);
  }
  .vehicle-title {
    font-size: 1.15rem;
    color: var(--text-primary);
    margin-bottom: 4px;
  }
  .nopol-tag {
    font-family: monospace;
    font-size: 0.8125rem;
    color: var(--text-muted);
    background: var(--bg-secondary);
    padding: 2px 6px;
    border-radius: 4px;
    width: fit-content;
    margin-bottom: 16px;
  }
  .spec-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 16px;
    border-top: 1px solid var(--border-color);
    padding-top: 12px;
  }
  .spec-item {
    display: flex;
    justify-content: space-between;
    font-size: 0.8125rem;
  }
  .spec-item .label {
    color: var(--text-muted);
  }
  .spec-item .value {
    color: var(--text-primary);
    font-weight: 500;
  }
  .capitalize {
    text-transform: capitalize;
  }
  .facilities-section {
    margin-top: auto;
    border-top: 1px solid var(--border-color);
    padding-top: 12px;
  }
  .section-label {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-muted);
    margin-bottom: 6px;
    display: block;
  }
  .facilities-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .facility-tag {
    font-size: 0.7rem;
    background: var(--bg-secondary);
    color: var(--text-secondary);
    padding: 2px 6px;
    border-radius: 4px;
  }
</style>
