<script lang="ts">
  import { authStore } from '$lib/features/auth/presentation/stores/auth.store';
  import { page } from '$app/stores';

  interface Props {
    title?: string;
    collapsed?: boolean;
  }

  let { title = 'SILOGIS', collapsed = false }: Props = $props();

  // Derive page title from current path
  const pageTitles: Record<string, string> = {
    '/admin/dashboard':  'Dashboard',
    '/admin/kendaraan':  'Master Kendaraan',
    '/admin/trayek':     'Master Trayek',
    '/admin/fasilitas':  'Master Fasilitas',
    '/admin/wilayah':    'Master Wilayah',
    '/admin/jadwal':     'Jadwal Booking',
    '/admin/verifikasi': 'Verifikasi Booking',
    '/admin/lembur':     'Lembur Driver',
    '/admin/akun':       'Manajemen Akun',
    '/driver/dashboard': 'Dashboard',
    '/driver/jadwal':    'Jadwal Saya',
    '/driver/lembur':    'Lembur',
    '/driver/profil':    'Profil Saya',
    '/user/dashboard':   'Dashboard',
    '/user/booking':     'Booking Kendaraan',
    '/user/kendaraan':   'Daftar Kendaraan',
    '/user/riwayat':     'Riwayat Booking',
    '/user/bukti':       'Upload Bukti',
    '/user/penilaian':   'Penilaian Layanan',
  };

  let currentTitle = $derived(pageTitles[$page.url.pathname] ?? title);
  let now = $state(new Date());

  // Update clock every minute
  setInterval(() => { now = new Date(); }, 60000);

  let timeStr = $derived(now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
  let dateStr = $derived(now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
</script>

<header class="navbar" class:collapsed-offset={collapsed}>
  <div class="navbar-left">
    <div class="page-breadcrumb">
      <span class="breadcrumb-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
          <polyline points="9,22 9,12 15,12 15,22"/>
        </svg>
      </span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{currentTitle}</span>
    </div>
  </div>

  <div class="navbar-right">
    <!-- Date & Time -->
    <div class="datetime-chip">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
      </svg>
      <span class="time">{timeStr}</span>
      <span class="date-sep">·</span>
      <span class="date">{dateStr}</span>
    </div>

    <!-- Notification bell -->
    <button class="icon-btn" aria-label="Notifikasi">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
      <span class="notif-dot"></span>
    </button>

    <!-- User chip -->
    <div class="user-chip">
      <div class="user-avatar-sm">
        {($authStore.user?.name?.[0] ?? 'U').toUpperCase()}
      </div>
      <div class="user-chip-info">
        <span class="user-chip-name">{$authStore.user?.name ?? 'User'}</span>
        <span class="user-chip-role">{$authStore.user?.role ?? ''}</span>
      </div>
    </div>
  </div>
</header>

<style>
  .navbar {
    position: fixed;
    top: 0;
    left: var(--sidebar-width);
    right: 0;
    height: var(--navbar-height);
    background: var(--bg-tertiary);
    border-bottom: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 28px;
    z-index: 90;
    box-shadow: var(--shadow-xs);
    transition: left var(--transition-normal);
  }

  .navbar.collapsed-offset {
    left: var(--sidebar-collapsed-width);
  }

  .navbar-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .page-breadcrumb {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.875rem;
  }

  .breadcrumb-icon {
    color: var(--text-muted);
    display: flex;
    align-items: center;
  }

  .breadcrumb-sep {
    color: var(--text-muted);
  }

  .breadcrumb-current {
    font-weight: 600;
    color: var(--text-primary);
  }

  .navbar-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .datetime-chip {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8125rem;
    color: var(--text-muted);
    background: var(--bg-secondary);
    padding: 6px 12px;
    border-radius: 99px;
    border: 1px solid var(--border-color);
  }

  .date-sep {
    opacity: 0.5;
  }

  .time {
    font-weight: 600;
    color: var(--text-secondary);
  }

  @media (max-width: 1024px) {
    .date { display: none; }
    .date-sep { display: none; }
  }

  .icon-btn {
    position: relative;
    width: 36px;
    height: 36px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-color);
    background: transparent;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background var(--transition-fast);
  }

  .icon-btn:hover {
    background: var(--bg-secondary);
  }

  .notif-dot {
    position: absolute;
    top: 7px; right: 7px;
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--danger);
    border: 2px solid var(--bg-tertiary);
  }

  .user-chip {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 12px 4px 4px;
    border-radius: 99px;
    border: 1px solid var(--border-color);
    background: var(--bg-secondary);
    cursor: pointer;
    transition: background var(--transition-fast);
  }

  .user-chip:hover {
    background: var(--border-color);
  }

  .user-avatar-sm {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: var(--primary);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.75rem;
    flex-shrink: 0;
  }

  .user-chip-info {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .user-chip-name {
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
  }

  .user-chip-role {
    font-size: 0.6875rem;
    color: var(--text-muted);
    text-transform: capitalize;
  }
</style>
