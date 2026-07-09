<script lang="ts">
  import { mockPenilaian } from '$lib/shared/infrastructure/mock/mockData';
  import { goto } from '$app/navigation';

  let ratingDriver = $state(5);
  let ratingKendaraan = $state(5);
  let ratingLayanan = $state(5);
  let komentar = $state('');

  function handleSubmitRating(e: Event) {
    e.preventDefault();

    const newRating = {
      id: `p${mockPenilaian.length + 1}`,
      booking_id: 'b3',
      user_id: '3',
      user_nama: 'Siti Rahayu, S.E.',
      driver_nama: 'Budi Santoso',
      kendaraan_nopol: 'L 5678 CD',
      rating_driver: ratingDriver,
      rating_kendaraan: ratingKendaraan,
      rating_layanan: ratingLayanan,
      komentar: komentar,
      created_at: new Date().toISOString().split('T')[0]
    };

    mockPenilaian.push(newRating);
    alert("Terima kasih atas penilaian Anda! Saran & penilaian Anda sangat berharga bagi peningkatan layanan kami.");
    goto('/user/dashboard');
  }
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Isi Penilaian Kepuasan</h1>
    <p>Beri penilaian terhadap kinerja pengemudi, kondisi kendaraan, serta layanan perjalanan operasional Anda.</p>
  </div>

  <div class="card card-narrow">
    <form onsubmit={handleSubmitRating}>
      <div class="rating-group">
        <span class="rating-label">Bagaimana Kinerja Pengemudi (Driver)?</span>
        <div class="stars">
          {#each [1, 2, 3, 4, 5] as star}
            <button type="button" class="star-btn" class:active={ratingDriver >= star} onclick={() => ratingDriver = star}>
              ★
            </button>
          {/each}
        </div>
      </div>

      <div class="rating-group">
        <span class="rating-label">Bagaimana Kondisi & Kenyamanan Kendaraan?</span>
        <div class="stars">
          {#each [1, 2, 3, 4, 5] as star}
            <button type="button" class="star-btn" class:active={ratingKendaraan >= star} onclick={() => ratingKendaraan = star}>
              ★
            </button>
          {/each}
        </div>
      </div>

      <div class="rating-group">
        <span class="rating-label">Bagaimana Layanan Sistem Secara Keseluruhan?</span>
        <div class="stars">
          {#each [1, 2, 3, 4, 5] as star}
            <button type="button" class="star-btn" class:active={ratingLayanan >= star} onclick={() => ratingLayanan = star}>
              ★
            </button>
          {/each}
        </div>
      </div>

      <div class="form-group mt-24">
        <label class="form-label" for="comment">Tulis Komentar atau Saran Tambahan</label>
        <textarea class="form-textarea" id="comment" bind:value={komentar} placeholder="Ketik kritik, saran, atau pujian Anda di sini..." rows="4"></textarea>
      </div>

      <div class="form-actions-wrapper">
        <a href="/user/dashboard" class="btn btn-outline">Batal</a>
        <button class="btn btn-primary" type="submit">Kirim Penilaian</button>
      </div>
    </form>
  </div>
</div>

<style>
  .card-narrow {
    max-width: 550px;
    margin: 0 auto;
  }
  .rating-group {
    margin-bottom: 24px;
  }
  .rating-label {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-secondary);
    display: block;
    margin-bottom: 8px;
  }
  .stars {
    display: flex;
    gap: 8px;
  }
  .star-btn {
    background: none;
    border: none;
    font-size: 2rem;
    color: #e2e8f0;
    cursor: pointer;
    transition: color var(--transition-fast);
    padding: 0;
  }
  .star-btn.active {
    color: var(--warning);
  }
  .mt-24 {
    margin-top: 24px;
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
