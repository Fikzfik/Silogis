<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { authStore } from '$lib/features/auth/presentation/stores/auth.store';
  import { slide } from 'svelte/transition';

  interface NavItem {
    label: string;
    href?: string;
    icon: string;
    children?: { label: string; href: string; }[];
  }

  interface Props {
    role: 'admin' | 'driver' | 'user';
    collapsed?: boolean;
  }

  let { role, collapsed = $bindable(false) }: Props = $props();

  const navItems: Record<string, NavItem[]> = {
    admin: [
      { label: 'Dashboard',       href: '/admin/dashboard',   icon: 'dashboard' },
      { 
        label: 'Data Master',
        icon: 'database',
        children: [
          { label: 'Data Kendaraan', href: '/admin/kendaraan' },
          { label: 'Data User',      href: '/admin/akun' },
          { label: 'Data Driver',    href: '/admin/driver' },
          { label: 'Data Kernet',    href: '/admin/kernet' },
          { label: 'Data Trayek',    href: '/admin/trayek' },
        ]
      },
      { label: 'Jadwal Booking',  href: '/admin/jadwal',      icon: 'calendar' },
      { label: 'Verifikasi',      href: '/admin/verifikasi',  icon: 'check-circle' },
      { label: 'Lembur Driver',   href: '/admin/lembur',      icon: 'clock' },
    ],
    driver: [
      { label: 'Dashboard',       href: '/driver/dashboard',  icon: 'dashboard' },
      { label: 'Jadwal Saya',     href: '/driver/jadwal',     icon: 'calendar' },
      { label: 'Lembur',          href: '/driver/lembur',     icon: 'clock' },
      { label: 'Profil',          href: '/driver/profil',     icon: 'user' },
    ],
    user: [
      { label: 'Dashboard',       href: '/user/dashboard',    icon: 'dashboard' },
      { label: 'Booking',         href: '/user/booking',      icon: 'booking' },
      { label: 'Kendaraan',       href: '/user/kendaraan',    icon: 'car' },
      { label: 'Riwayat',         href: '/user/riwayat',      icon: 'history' },
      { label: 'Upload Bukti',    href: '/user/bukti',        icon: 'upload' },
      { label: 'Penilaian',       href: '/user/penilaian',    icon: 'star' },
    ],
  };

  const roleLabels: Record<string, string> = {
    admin: 'Admin / Manajemen',
    driver: 'Driver / Pengemudi',
    user: 'Pengguna',
  };

  let items = $derived(navItems[role] ?? []);
  let currentPath = $derived($page.url.pathname);

  let isDataMasterExpanded = $state(false);

  // Auto-expand Data Master if current page is one of the sub-items
  $effect(() => {
    if (
      currentPath.includes('/admin/kendaraan') ||
      currentPath.includes('/admin/akun') ||
      currentPath.includes('/admin/driver') ||
      currentPath.includes('/admin/kernet') ||
      currentPath.includes('/admin/trayek')
    ) {
      isDataMasterExpanded = true;
    }
  });

  function handleParentClick() {
    if (collapsed) {
      collapsed = false;
      isDataMasterExpanded = true;
    } else {
      isDataMasterExpanded = !isDataMasterExpanded;
    }
  }

  function isActive(href: string | undefined): boolean {
    if (!href) return false;
    return currentPath === href || currentPath.startsWith(href + '/');
  }

  function handleLogout() {
    authStore.logout();
    goto('/login');
  }
</script>

<aside class="sidebar" class:collapsed>
  <!-- Logo -->
  <div class="sidebar-logo">
    <div class="logo-icon">
      <img src="/logo_unair.png" alt="Logo Unair" class="unair-logo-img" />
    </div>
    {#if !collapsed}
      <div class="logo-text">
        <span class="logo-name">UNAIR SILOGIS</span>
        <span class="logo-sub">Management System</span>
      </div>
    {/if}
    <button class="collapse-btn" onclick={() => collapsed = !collapsed} aria-label="Toggle sidebar">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        {#if collapsed}
          <path d="M9 18l6-6-6-6"/>
        {:else}
          <path d="M15 18l-6-6 6-6"/>
        {/if}
      </svg>
    </button>
  </div>

  <!-- Role badge -->
  {#if !collapsed}
    <div class="role-badge">
      <span class="role-label">{roleLabels[role]}</span>
    </div>
  {/if}

  <!-- Navigation -->
  <nav class="sidebar-nav">
    {#each items as item}
      {#if item.children}
        <!-- Collapsible Parent Item -->
        <button
          type="button"
          class="nav-item nav-item-parent"
          class:active={item.children.some(child => isActive(child.href))}
          onclick={handleParentClick}
        >
          <span class="nav-icon color-database">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <ellipse cx="12" cy="5" rx="9" ry="3"/>
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
              <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>
            </svg>
          </span>
          {#if !collapsed}
            <span class="nav-label">{item.label}</span>
            <span class="chevron-icon" class:expanded={isDataMasterExpanded}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </span>
          {/if}
        </button>

        <!-- Submenu List -->
        {#if isDataMasterExpanded && !collapsed}
          <div class="sub-nav-list" transition:slide={{ duration: 700 }}>
            {#each item.children as child}
              <a
                href={child.href}
                class="sub-nav-item"
                class:active={isActive(child.href)}
              >
                <span class="sub-nav-dot dot-{child.href.split('/').pop()}"></span>
                <span>{child.label}</span>
              </a>
            {/each}
          </div>
        {/if}
      {:else}
        <!-- Regular Item -->
        <a
          href={item.href}
          class="nav-item"
          class:active={isActive(item.href)}
          title={collapsed ? item.label : ''}
        >
          <span class="nav-icon color-{item.icon}">
            {#if item.icon === 'dashboard'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
            {:else if item.icon === 'car'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M5 17H3a1 1 0 01-1-1v-5l3.5-7h11l3.5 7V16a1 1 0 01-1 1h-2"/>
                <circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/>
              </svg>
            {:else if item.icon === 'calendar'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            {:else if item.icon === 'check-circle'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>
              </svg>
            {:else if item.icon === 'clock'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
              </svg>
            {:else if item.icon === 'booking'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10,9 9,9 8,9"/>
              </svg>
            {:else if item.icon === 'history'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <polyline points="1,4 1,10 7,10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
              </svg>
            {:else if item.icon === 'upload'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17,8 12,3 7,8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            {:else if item.icon === 'star'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
              </svg>
            {:else if item.icon === 'user'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            {/if}
          </span>
          {#if !collapsed}
            <span class="nav-label">{item.label}</span>
          {/if}
          {#if isActive(item.href)}
            <span class="nav-active-bar"></span>
          {/if}
        </a>
      {/if}
    {/each}
  </nav>

  <!-- User info + logout -->
  <div class="sidebar-footer">
    {#if !collapsed}
      <div class="user-info">
        <div class="user-avatar">
          {($authStore.user?.name?.[0] ?? 'U').toUpperCase()}
        </div>
        <div class="user-details">
          <span class="user-name">{$authStore.user?.name ?? 'User'}</span>
          <span class="user-role">{roleLabels[role]}</span>
        </div>
      </div>
    {/if}
    <button class="logout-btn" onclick={handleLogout} title="Keluar">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
        <polyline points="16,17 21,12 16,7"/><line x1="21" y1="12" x2="9" y2="12"/>
      </svg>
    </button>
  </div>
</aside>

<style>
  .sidebar {
    position: fixed;
    top: 0; left: 0; bottom: 0;
    width: var(--sidebar-width);
    background: #f8fafc;
    display: flex;
    flex-direction: column;
    z-index: 100;
    border-right: 1px solid #e2e8f0;
    transition: width var(--transition-normal);
    overflow: visible;
  }

  .sidebar.collapsed {
    width: var(--sidebar-collapsed-width);
  }

  .sidebar.collapsed .sidebar-nav {
    padding: 8px 6px;
  }

  .sidebar.collapsed .nav-item {
    padding: 10px 0;
    justify-content: center;
    gap: 0;
  }

  /* Logo */
  .sidebar-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 24px 18px 20px;
    position: relative;
    flex-shrink: 0;
    transition: padding var(--transition-normal), justify-content var(--transition-normal);
  }

  .sidebar.collapsed .sidebar-logo {
    padding: 24px 0 20px;
    justify-content: center;
  }

  .unair-logo-img {
    width: 32px;
    height: 32px;
    object-fit: contain;
  }

  .logo-icon {
    width: 38px;
    height: 38px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .logo-text {
    display: flex;
    flex-direction: column;
    line-height: 1.25;
  }

  .logo-name {
    font-family: var(--font-heading);
    font-size: 1rem;
    font-weight: 700;
    color: #004b87;
    letter-spacing: -0.01em;
  }

  .logo-sub {
    font-size: 0.72rem;
    color: #64748b;
    letter-spacing: 0;
    text-transform: none;
    margin-top: 1px;
    font-weight: 500;
  }

  .collapse-btn {
    position: absolute;
    right: -13px;
    top: 50%;
    transform: translateY(-50%);
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    color: #64748b;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: var(--shadow-sm);
    z-index: 10;
    transition: background var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
  }

  .collapse-btn:hover {
    background: #f8fafc;
    color: #004b87;
    border-color: #004b87;
  }

  /* Role badge */
  .role-badge {
    margin: 0 16px 16px;
    padding: 6px 12px;
    background: #f1f5f9;
    border-radius: var(--radius-sm);
    border: 1px solid #e2e8f0;
    flex-shrink: 0;
  }

  .role-label {
    font-size: 0.6875rem;
    font-weight: 600;
    color: #475569;
    text-transform: uppercase;
    letter-spacing: 0.07em;
  }

  /* Nav */
  .sidebar-nav {
    flex: 1;
    overflow-y: auto;
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .sidebar-nav::-webkit-scrollbar { width: 0; }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    border-radius: 8px;
    color: #475569;
    text-decoration: none;
    font-size: 0.875rem;
    font-weight: 550;
    transition: background var(--transition-fast), color var(--transition-fast);
    position: relative;
    white-space: nowrap;
    overflow: hidden;
  }

  .nav-item :global(svg) {
    transition: color var(--transition-fast);
  }

  .nav-item:hover {
    background: #f1f5f9;
    color: #0f172a;
  }

  .nav-item.active {
    background: linear-gradient(90deg, rgba(0, 75, 135, 0.08) 0%, rgba(0, 75, 135, 0.02) 100%);
    color: #004b87;
    font-weight: 700;
    box-shadow: inset 3px 0 0 #004b87;
    border-radius: 8px;
  }

  .nav-item.active .nav-icon {
    background: #004b87 !important;
    color: #ffffff !important;
    transform: scale(1.05);
    box-shadow: 0 4px 10px rgba(0, 75, 135, 0.2);
  }

  .nav-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all var(--transition-fast);
  }

  .nav-icon :global(svg) {
    width: 18px;
    height: 18px;
    transition: all var(--transition-fast);
    color: currentColor !important;
  }

  /* Vibrant pastels for inactive icons */
  .color-dashboard { background: #e0f2fe; color: #0284c7; }
  .color-database { background: #ffedd5; color: #ea580c; }
  .color-calendar { background: #ccfbf1; color: #0d9488; }
  .color-check-circle { background: #d1fae5; color: #059669; }
  .color-clock { background: #e0e7ff; color: #4f46e5; }
  .color-car { background: #fce7f3; color: #db2777; }
  .color-history { background: #f3e8ff; color: #9333ea; }
  .color-upload { background: #fef9c3; color: #ca8a04; }
  .color-star { background: #ffedd5; color: #d97706; }
  .color-user { background: #e0f2fe; color: #0369a1; }
  .color-booking { background: #f1f5f9; color: #475569; }

  /* Active states with matching solid colors and subtle glow */
  .nav-item.active .color-dashboard { background: #0284c7; color: #ffffff !important; box-shadow: 0 4px 10px rgba(2, 132, 199, 0.3); }
  .nav-item.active .color-database { background: #ea580c; color: #ffffff !important; box-shadow: 0 4px 10px rgba(234, 88, 12, 0.3); }
  .nav-item.active .color-calendar { background: #0d9488; color: #ffffff !important; box-shadow: 0 4px 10px rgba(13, 148, 136, 0.3); }
  .nav-item.active .color-check-circle { background: #059669; color: #ffffff !important; box-shadow: 0 4px 10px rgba(5, 150, 105, 0.3); }
  .nav-item.active .color-clock { background: #4f46e5; color: #ffffff !important; box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3); }
  .nav-item.active .color-car { background: #db2777; color: #ffffff !important; box-shadow: 0 4px 10px rgba(219, 39, 119, 0.3); }
  .nav-item.active .color-history { background: #9333ea; color: #ffffff !important; box-shadow: 0 4px 10px rgba(147, 51, 234, 0.3); }
  .nav-item.active .color-upload { background: #ca8a04; color: #ffffff !important; box-shadow: 0 4px 10px rgba(202, 138, 4, 0.3); }
  .nav-item.active .color-star { background: #d97706; color: #ffffff !important; box-shadow: 0 4px 10px rgba(217, 119, 6, 0.3); }
  .nav-item.active .color-user { background: #0369a1; color: #ffffff !important; box-shadow: 0 4px 10px rgba(3, 105, 161, 0.3); }
  .nav-item.active .color-booking { background: #475569; color: #ffffff !important; box-shadow: 0 4px 10px rgba(71, 85, 105, 0.3); }

  .nav-label {
    flex: 1;
  }

  .nav-active-bar {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 4px;
    height: 22px;
    background: #004b87;
    border-radius: 4px 0 0 4px;
  }

  /* Collapsible parent button styling */
  .nav-item-parent {
    background: none;
    border: none;
    width: 100%;
    text-align: left;
    cursor: pointer;
    font-family: inherit;
    outline: none;
  }

  .chevron-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #64748b;
    transition: transform var(--transition-fast);
    margin-left: auto;
  }

  .chevron-icon.expanded {
    transform: rotate(180deg);
  }

  /* Sub-nav List */
  .sub-nav-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding-left: 28px;
    margin: 2px 12px;
  }

  .sub-nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: 6px;
    color: #475569;
    text-decoration: none;
    font-size: 0.8125rem;
    font-weight: 550;
    transition: background var(--transition-fast), color var(--transition-fast);
  }

  .sub-nav-item:hover {
    background: #f1f5f9;
    color: #0f172a;
  }

  .sub-nav-item.active {
    background: rgba(0, 75, 135, 0.05);
    color: #004b87;
    font-weight: 700;
    box-shadow: inset 2.5px 0 0 #004b87;
    border-radius: 6px;
  }

  .sub-nav-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    transition: background var(--transition-fast);
  }

  .sub-nav-dot.dot-kendaraan { background: #10b981; }
  .sub-nav-dot.dot-akun { background: #8b5cf6; }
  .sub-nav-dot.dot-driver { background: #3b82f6; }
  .sub-nav-dot.dot-kernet { background: #f59e0b; }
  .sub-nav-dot.dot-trayek { background: #f43f5e; }

  .sub-nav-item:not(.active) .sub-nav-dot.dot-kendaraan { background: rgba(16, 185, 129, 0.4); }
  .sub-nav-item:not(.active) .sub-nav-dot.dot-akun { background: rgba(139, 92, 246, 0.4); }
  .sub-nav-item:not(.active) .sub-nav-dot.dot-driver { background: rgba(59, 130, 246, 0.4); }
  .sub-nav-item:not(.active) .sub-nav-dot.dot-kernet { background: rgba(245, 158, 11, 0.4); }
  .sub-nav-item:not(.active) .sub-nav-dot.dot-trayek { background: rgba(244, 63, 94, 0.4); }

  /* Footer */
  .sidebar-footer {
    padding: 16px 12px;
    border-top: 1px solid #e2e8f0;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
    background: #f8fafc;
  }

  .user-info {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .user-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #e8edf8;
    border: 1px solid rgba(0, 75, 135, 0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.8125rem;
    color: #004b87;
    flex-shrink: 0;
  }

  .user-details {
    display: flex;
    flex-direction: column;
    min-width: 0;
    gap: 1px;
  }

  .user-name {
    font-size: 0.8125rem;
    font-weight: 600;
    color: #1e293b;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .user-role {
    font-size: 0.6875rem;
    color: #64748b;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .logout-btn {
    width: 34px;
    height: 34px;
    border-radius: var(--radius-sm);
    border: 1px solid #e2e8f0;
    background: #ffffff;
    color: #64748b;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: all var(--transition-fast);
  }

  .logout-btn:hover {
    background: rgba(239, 68, 68, 0.08);
    border-color: rgba(239, 68, 68, 0.2);
    color: #ef4444;
  }
</style>
