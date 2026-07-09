<script lang="ts">
  import Badge from '$lib/shared/presentation/components/ui/Badge.svelte';
  import { mockBookings, mockDrivers, mockKendaraan } from '$lib/shared/infrastructure/mock/mockData';
  import type { Booking } from '$lib/shared/domain/types';

  let bookings = $state(mockBookings);
  let drivers = $state(mockDrivers.filter(d => d.status === 'aktif'));
  let vehicles = $state(mockKendaraan);

  let selectedBooking: Booking | null = $state(null);
  let isVerifyModalOpen = $state(false);

  let selectedDriverId = $state('');
  let selectedVehicleId = $state('');
  let catatan = $state('');

  function openVerifyModal(booking: Booking) {
    selectedBooking = booking;
    selectedDriverId = '';
    selectedVehicleId = '';
    catatan = '';
    isVerifyModalOpen = true;
  }

  function handleApprove(e: Event) {
    e.preventDefault();
    if (!selectedBooking) return;

    const driver = drivers.find(d => d.id === selectedDriverId);
    const vehicle = vehicles.find(v => v.id === selectedVehicleId);

    bookings = bookings.map(b => {
      if (b.id === selectedBooking!.id) {
        return {
          ...b,
          status: 'disetujui' as const,
          driver_id: driver?.id,
          driver_nama: driver?.nama,
          kendaraan_id: vehicle?.id,
          kendaraan: vehicle ? { nopol: vehicle.nopol, merk: vehicle.merk, tipe: vehicle.tipe } : undefined,
          catatan: catatan || undefined
        };
      }
      return b;
    });

    isVerifyModalOpen = false;
  }

  function handleReject(id: string) {
    const reason = prompt("Masukkan alasan penolakan:");
    if (reason === null) return; // cancelled

    bookings = bookings.map(b => {
      if (b.id === id) {
        return {
          ...b,
          status: 'ditolak' as const,
          catatan: reason || undefined
        };
      }
      return b;
    });
  }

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

  // Table limit and search states
  let pageSize = $state(10);
  let searchQuery = $state('');

  let filteredBookings = $derived(
    bookings.filter(booking => {
      const query = searchQuery.toLowerCase();
      return (
        booking.kode_booking.toLowerCase().includes(query) ||
        booking.user_nama.toLowerCase().includes(query) ||
        booking.user_divisi.toLowerCase().includes(query) ||
        booking.tujuan.toLowerCase().includes(query) ||
        booking.keperluan.toLowerCase().includes(query) ||
        booking.status.toLowerCase().includes(query) ||
        (booking.driver_nama && booking.driver_nama.toLowerCase().includes(query)) ||
        (booking.kendaraan && (
          booking.kendaraan.merk.toLowerCase().includes(query) || 
          booking.kendaraan.tipe.toLowerCase().includes(query) ||
          booking.kendaraan.nopol.toLowerCase().includes(query)
        ))
      );
    })
  );

  let paginatedBookings = $derived(
    filteredBookings.slice(0, pageSize)
  );
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Verifikasi & Persetujuan Booking</h1>
    <p>Tinjau pengajuan sewa kendaraan, tentukan driver serta armada yang tersedia.</p>
  </div>

  <div class="card">
    <div class="table-filter-bar">
      <div class="entries-control">
        <span>Show</span>
        <select bind:value={pageSize} class="entries-select">
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
        <span>entries</span>
      </div>
      <div class="search-control">
        <div class="search-input-wrapper">
          <input
            type="text"
            bind:value={searchQuery}
            placeholder="Search..."
            class="search-input"
          />
          <span class="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
        </div>
      </div>
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Kode Booking</th>
            <th>Pemohon / Unit</th>
            <th>Tujuan / Keperluan</th>
            <th>Tanggal Perjalanan</th>
            <th>Penumpang</th>
            <th>Status</th>
            <th>Penugasan</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {#each paginatedBookings as booking}
            <tr>
              <td class="font-mono text-bold">{booking.kode_booking}</td>
              <td>
                <div class="user-info-cell">
                  <span class="name">{booking.user_nama}</span>
                  <span class="divisi">{booking.user_divisi}</span>
                </div>
              </td>
              <td>
                <div class="purpose-cell">
                  <span class="dest">{booking.tujuan}</span>
                  <span class="reason">{booking.keperluan}</span>
                </div>
              </td>
              <td>
                <div class="date-cell">
                  <span>{booking.tanggal_berangkat}</span>
                  <span class="sub">s/d {booking.tanggal_kembali}</span>
                </div>
              </td>
              <td>{booking.penumpang} Orang</td>
              <td>
                <Badge variant={getBadgeVariant(booking.status)} dot>
                  {booking.status}
                </Badge>
              </td>
              <td>
                {#if booking.driver_nama && booking.kendaraan}
                  <div class="assignment-cell">
                    <span>🚗 {booking.kendaraan.merk} ({booking.kendaraan.nopol})</span>
                    <span>👨‍✈️ {booking.driver_nama}</span>
                  </div>
                {:else if booking.status === 'ditolak'}
                  <span class="rejected-text">Ditolak: {booking.catatan || '-'}</span>
                {:else}
                  <span class="unassigned">- Belum Ditugaskan -</span>
                {/if}
              </td>
              <td>
                {#if booking.status === 'pending'}
                  <div class="actions">
                    <button class="btn btn-secondary btn-sm" onclick={() => openVerifyModal(booking)}>
                      Verifikasi
                    </button>
                    <button class="btn btn-outline btn-sm btn-danger-custom" onclick={() => handleReject(booking.id)}>
                      Tolak
                    </button>
                  </div>
                {:else}
                  <span class="completed-action">Selesai diproses</span>
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- VERIFICATION MODAL -->
{#if isVerifyModalOpen && selectedBooking}
  <div class="modal-backdrop-custom" onclick={() => isVerifyModalOpen = false}>
    <div class="modal-box-custom" onclick={e => e.stopPropagation()}>
      <h3>Verifikasi Pengajuan {selectedBooking.kode_booking}</h3>
      <p class="modal-sub">Pilih driver dan armada yang akan ditugaskan untuk perjalanan ini.</p>
      
      <form onsubmit={handleApprove}>
        <div class="form-group">
          <label class="form-label" for="driver-select">Pilih Driver</label>
          <select class="form-select" id="driver-select" bind:value={selectedDriverId} required>
            <option value="">-- Pilih Driver Aktif --</option>
            {#each drivers as driver}
              <option value={driver.id}>{driver.nama} (SIM: {driver.no_sim})</option>
            {/each}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="vehicle-select">Pilih Kendaraan</label>
          <select class="form-select" id="vehicle-select" bind:value={selectedVehicleId} required>
            <option value="">-- Pilih Kendaraan Tersedia --</option>
            {#each vehicles as vehicle}
              <option value={vehicle.id}>{vehicle.merk} {vehicle.tipe} ({vehicle.nopol}) - Cap: {vehicle.kapasitas} Seat</option>
            {/each}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="notes">Catatan Persetujuan</label>
          <textarea class="form-textarea" id="notes" bind:value={catatan} placeholder="Catatan tambahan untuk pemohon..."></textarea>
        </div>

        <div class="modal-actions">
          <button class="btn btn-outline" type="button" onclick={() => isVerifyModalOpen = false}>Batal</button>
          <button class="btn btn-primary" type="submit">Setujui & Tugaskan</button>
        </div>
      </form>
    </div>
  </div>
{/if}

<style>
  .font-mono { font-family: monospace; }
  .text-bold { font-weight: 600; }
  
  .user-info-cell, .purpose-cell, .date-cell, .assignment-cell {
    display: flex;
    flex-direction: column;
  }
  
  .user-info-cell .name, .purpose-cell .dest {
    font-weight: 500;
    color: var(--text-primary);
  }
  
  .user-info-cell .divisi, .purpose-cell .reason, .date-cell .sub, .assignment-cell span:last-child {
    font-size: 0.75rem;
    color: var(--text-muted);
  }
  
  .unassigned {
    font-style: italic;
    color: var(--text-muted);
    font-size: 0.8125rem;
  }

  .rejected-text {
    font-size: 0.8125rem;
    color: var(--danger);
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
  
  .completed-action {
    font-size: 0.8125rem;
    color: var(--text-muted);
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
    max-width: 500px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  }

  .modal-box-custom h3 {
    margin-bottom: 4px;
  }

  .modal-sub {
    font-size: 0.875rem;
    color: var(--text-muted);
    margin-bottom: 20px;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
  }

  /* Table Filter and Search Bar styles */
  .table-filter-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    gap: 16px;
  }

  @media (max-width: 600px) {
    .table-filter-bar {
      flex-direction: column;
      align-items: stretch;
    }
  }

  .entries-control {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.875rem;
    color: #64748b;
  }

  .entries-select {
    padding: 6px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background-color: #ffffff;
    outline: none;
    font-size: 0.875rem;
    color: #1e293b;
    transition: border-color 0.2s;
  }

  .entries-select:focus {
    border-color: #004b87;
  }

  .search-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 260px;
  }

  @media (max-width: 600px) {
    .search-input-wrapper {
      width: 100%;
    }
  }

  .search-input {
    width: 100%;
    padding: 8px 36px 8px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    outline: none;
    font-size: 0.875rem;
    color: #1e293b;
    transition: all 0.2s;
    background-color: #ffffff;
  }

  .search-input:focus {
    border-color: #004b87;
    box-shadow: 0 0 0 3px rgba(0, 75, 135, 0.1);
  }

  .search-icon {
    position: absolute;
    right: 12px;
    color: #94a3b8;
    display: flex;
    align-items: center;
    pointer-events: none;
  }
</style>
