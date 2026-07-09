<script lang="ts">
  import { authStore } from '$lib/features/auth/presentation/stores/auth.store';
</script>

<div class="page-container fade-in">
  <div class="page-header">
    <h1>Profil Pengemudi</h1>
    <p>Lihat detail data diri dan informasi kepegawaian Anda di Universitas Airlangga.</p>
  </div>

  <div class="card card-narrow">
    <div class="profile-header">
      <div class="profile-avatar">
        {($authStore.user?.name?.[0] ?? 'D').toUpperCase()}
      </div>
      <div class="profile-info">
        <h2>{$authStore.user?.name ?? 'Budi Santoso'}</h2>
        <span class="profile-role">Driver Operasional</span>
      </div>
    </div>

    <div class="divider"></div>

    <div class="profile-details">
      <div class="detail-row">
        <span class="label">NIP:</span>
        <span class="value font-mono">{$authStore.user?.nipnik ?? '198001010002'}</span>
      </div>
      <div class="detail-row">
        <span class="label">Email Unair:</span>
        <span class="value">{$authStore.user?.email ?? 'budi.santoso@unair.ac.id'}</span>
      </div>
      <div class="detail-row">
        <span class="label">Divisi:</span>
        <span class="value">Biro Umum / Transportasi</span>
      </div>
      <div class="detail-row">
        <span class="label">Nomor Lisensi (SIM):</span>
        <span class="value font-mono">SIM-B-2019-001</span>
      </div>
      <div class="detail-row">
        <span class="label">Nomor Telepon:</span>
        <span class="value">081234567890</span>
      </div>
      <div class="detail-row">
        <span class="label">Status Kepegawaian:</span>
        <span class="value text-success">Aktif</span>
      </div>
    </div>
  </div>
</div>

<style>
  .card-narrow {
    max-width: 550px;
    margin: 0 auto;
  }
  .profile-header {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .profile-avatar {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--primary);
    color: white;
    font-size: 1.8rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 3px solid var(--border-color);
  }
  .profile-info h2 {
    font-size: 1.3rem;
    color: var(--text-primary);
    margin-bottom: 2px;
  }
  .profile-role {
    font-size: 0.8125rem;
    color: var(--text-muted);
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .profile-details {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .detail-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.875rem;
    padding-bottom: 8px;
    border-bottom: 1px dashed var(--border-color);
  }
  .detail-row:last-child {
    border-bottom: none;
  }
  .detail-row .label {
    color: var(--text-muted);
  }
  .detail-row .value {
    color: var(--text-primary);
    font-weight: 600;
  }
  .font-mono {
    font-family: monospace;
  }
  .text-success {
    color: var(--success);
  }
</style>
