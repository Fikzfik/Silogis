<script lang="ts">
  import Card from "$lib/shared/presentation/components/ui/Card.svelte";
  import Button from "$lib/shared/presentation/components/ui/Button.svelte";
  import { authStore } from "$lib/features/auth/presentation/stores/auth.store";
  import { goto } from "$app/navigation";

  // Svelte 5 Runes to capture load page props
  let { data } = $props();

  function handleLogout() {
    authStore.logout();
    goto("/login");
  }
</script>

<svelte:head>
  <title>Dashboard - Silogis</title>
</svelte:head>

<div class="dashboard-page">
  <header class="dashboard-header glass-panel">
    <div class="user-greeting">
      <h1 class="text-gradient">Dashboard Silogis</h1>
      <p class="subtitle">
        Selamat datang kembali, 
        <strong class="highlight">{$authStore.user?.name || "Administrator"}</strong> 
        (<span class="role">{$authStore.user?.role || "admin"}</span>)
      </p>
    </div>
    <div class="header-actions">
      <Button variant="secondary" onclick={handleLogout} class="logout-btn">
        <svg class="logout-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Keluar
      </Button>
    </div>
  </header>

  <main class="dashboard-grid">
    <Card class="stat-card">
      <div class="card-inner">
        <span class="icon-wrap bg-primary-glow">📦</span>
        <div class="stat-content">
          <p class="stat-label">Total Produk</p>
          <h3 class="stat-value">{data.stats.totalProducts}</h3>
        </div>
      </div>
    </Card>

    <Card class="stat-card">
      <div class="card-inner">
        <span class="icon-wrap bg-secondary-glow">🤝</span>
        <div class="stat-content">
          <p class="stat-label">Total Supplier</p>
          <h3 class="stat-value">{data.stats.totalSuppliers}</h3>
        </div>
      </div>
    </Card>

    <Card class="stat-card">
      <div class="card-inner">
        <span class="icon-wrap bg-indigo-glow">🧾</span>
        <div class="stat-content">
          <p class="stat-label">Total Transaksi</p>
          <h3 class="stat-value">{data.stats.totalOrders}</h3>
        </div>
      </div>
    </Card>

    <Card class="stat-card border-accent">
      <div class="card-inner">
        <span class="icon-wrap bg-accent-glow">🚚</span>
        <div class="stat-content">
          <p class="stat-label">Pengiriman Tertunda</p>
          <h3 class="stat-value text-rose">{data.stats.pendingDeliveries}</h3>
        </div>
      </div>
    </Card>
  </main>
</div>

<style>
  .dashboard-page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 32px;
    border-radius: 20px;
  }

  .user-greeting h1 {
    font-size: 1.75rem;
    margin-bottom: 4px;
  }

  .user-greeting .subtitle {
    font-size: 0.9rem;
    color: var(--text-secondary);
  }

  .user-greeting .highlight {
    color: var(--primary);
  }

  .user-greeting .role {
    text-transform: capitalize;
    color: var(--text-muted);
  }

  .logout-btn {
    width: auto !important;
    padding: 8px 16px !important;
  }

  .logout-icon {
    width: 18px;
    height: 18px;
  }

  .dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
  }

  .card-inner {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .icon-wrap {
    font-size: 2.25rem;
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.05);
  }

  .bg-primary-glow {
    background: rgba(99, 102, 241, 0.1);
  }

  .bg-secondary-glow {
    background: rgba(16, 185, 129, 0.1);
  }

  .bg-indigo-glow {
    background: rgba(79, 70, 229, 0.1);
  }

  .bg-accent-glow {
    background: rgba(244, 63, 94, 0.1);
  }

  .stat-content {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .stat-label {
    font-size: 0.875rem;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .stat-value {
    font-size: 1.75rem;
    font-weight: 800;
  }

  .text-rose {
    color: var(--accent);
  }

  .border-accent:hover {
    border-color: rgba(244, 63, 94, 0.3) !important;
  }
</style>
