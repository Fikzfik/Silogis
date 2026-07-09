<script lang="ts">
  interface Props {
    icon?: string; // emoji or svg string
    label: string;
    value: string | number;
    change?: string;     // e.g. "+12%"
    changeType?: 'up' | 'down' | 'neutral';
    color?: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'navy';
    class?: string;
  }

  let {
    icon,
    label,
    value,
    change,
    changeType = 'neutral',
    color = 'blue',
    class: cls = ''
  }: Props = $props();
</script>

<div class="stat-card color-{color} {cls}">
  <div class="stat-top">
    {#if icon}
      <div class="stat-icon">
        {icon}
      </div>
    {/if}
    {#if change}
      <span class="stat-change change-{changeType}">
        {#if changeType === 'up'}↑{:else if changeType === 'down'}↓{/if}
        {change}
      </span>
    {/if}
  </div>
  <div class="stat-body">
    <div class="stat-value">{value}</div>
    <div class="stat-label">{label}</div>
  </div>
</div>

<style>
  .stat-card {
    background: var(--bg-tertiary);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-card);
    padding: 20px 24px;
    transition: box-shadow var(--transition-fast), transform var(--transition-fast);
    position: relative;
    overflow: hidden;
  }

  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    border-radius: 3px 3px 0 0;
  }

  .stat-card:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }

  .color-blue::before   { background: #2196f3; }
  .color-navy::before   { background: #1e3a5f; }
  .color-green::before  { background: #10b981; }
  .color-amber::before  { background: #f59e0b; }
  .color-red::before    { background: #ef4444; }
  .color-purple::before { background: #8b5cf6; }

  .stat-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .stat-icon {
    font-size: 1.75rem;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
  }

  .stat-value {
    font-size: 1.875rem;
    font-weight: 800;
    font-family: var(--font-heading);
    color: var(--text-primary);
    letter-spacing: -0.02em;
    line-height: 1;
  }

  .stat-label {
    font-size: 0.8125rem;
    color: var(--text-muted);
    margin-top: 6px;
    font-weight: 500;
  }

  .stat-change {
    font-size: 0.75rem;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 99px;
  }

  .change-up {
    background: var(--success-bg);
    color: var(--success);
  }

  .change-down {
    background: var(--danger-bg);
    color: var(--danger);
  }

  .change-neutral {
    background: var(--bg-secondary);
    color: var(--text-muted);
  }
</style>
