<script lang="ts">
  import { mockBookings, mockTrayek } from '$lib/shared/infrastructure/mock/mockData';
  import type { Booking } from '$lib/shared/domain/types';
  import { goto } from '$app/navigation';

  let purpose = $state('');
  let destination = $state('');
  let departureDate = $state('');
  let returnDate = $state('');
  let passengers = $state(1);
  let selectedTrayekId = $state('');
  let proposalFile = $state<File | null>(null);

  function handleBookingSubmit(e: Event) {
    e.preventDefault();

    const trayek = mockTrayek.find(t => t.id === selectedTrayekId);

    const newBooking: Booking = {
      id: `b${mockBookings.length + 1}`,
      kode_booking: `BK-2025-000${mockBookings.length + 1}`,
      user_id: '3',
      user_nama: 'Siti Rahayu, S.E.',
      user_divisi: 'FEB',
      tujuan: destination,
      keperluan: purpose,
      tanggal_berangkat: departureDate,
      tanggal_kembali: returnDate,
      penumpang: passengers,
      trayek_id: trayek?.id,
      trayek_nama: trayek?.jurusan,
      status: 'pending',
      created_at: new Date().toISOString().split('T')[0]
    };

    mockBookings.unshift(newBooking);
    goto('/user/dashboard');
  }
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Pengajuan Sewa Kendaraan / Tempat</h1>
    <p>Silakan lengkapi formulir di bawah ini untuk mengajukan sewa kendaraan dinas Universitas Airlangga.</p>
  </div>

  <div class="card card-narrow">
    <form onsubmit={handleBookingSubmit}>
      <div class="form-group">
        <label class="form-label" for="purpose">Keperluan Perjalanan / Acara</label>
        <input class="form-input" id="purpose" type="text" bind:value={purpose} placeholder="Contoh: Menghadiri Rapat Dekan FEB" required />
      </div>

      <div class="form-group">
        <label class="form-label" for="destination">Detail Alamat Tujuan</label>
        <input class="form-input" id="destination" type="text" bind:value={destination} placeholder="Contoh: Gedung Rektorat UB, Malang" required />
      </div>

      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="departure">Tanggal Berangkat</label>
          <input class="form-input" id="departure" type="date" bind:value={departureDate} required />
        </div>

        <div class="form-group">
          <label class="form-label" for="return">Tanggal Kembali</label>
          <input class="form-input" id="return" type="date" bind:value={returnDate} required />
        </div>
      </div>

      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="passengers">Jumlah Penumpang (Orang)</label>
          <input class="form-input" id="passengers" type="number" min="1" bind:value={passengers} required />
        </div>

        <div class="form-group">
          <label class="form-label" for="trayek">Pilih Rute / Trayek Terdekat</label>
          <select class="form-select" id="trayek" bind:value={selectedTrayekId} required>
            <option value="">-- Pilih Trayek --</option>
            {#each mockTrayek as t}
              <option value={t.id}>{t.jurusan} ({t.kota_tujuan})</option>
            {/each}
          </select>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="proposal">Unggah Dokumen Proposal / Surat Tugas</label>
        <input class="form-input" id="proposal" type="file" required />
        <span class="file-help">Format PDF maks 2MB. Dokumen wajib diunggah untuk verifikasi administrasi.</span>
      </div>

      <div class="form-actions-wrapper">
        <a href="/user/dashboard" class="btn btn-outline">Batal</a>
        <button class="btn btn-primary" type="submit">Kirim Pengajuan</button>
      </div>
    </form>
  </div>
</div>

<style>
  .card-narrow {
    max-width: 650px;
    margin: 0 auto;
  }
  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .file-help {
    font-size: 0.75rem;
    color: var(--text-muted);
    margin-top: 4px;
  }
  .form-actions-wrapper {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 24px;
    border-top: 1px solid var(--border-color);
    padding-top: 16px;
  }
</style>
