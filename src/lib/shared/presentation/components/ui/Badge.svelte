<script lang="ts">
  interface Props {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'secondary';
    size?: 'sm' | 'md';
    dot?: boolean;
    class?: string;
    children?: import('svelte').Snippet;
  }

  let { variant = 'default', size = 'md', dot = false, class: cls = '', children }: Props = $props();
</script>

<span class="badge badge-{variant} badge-size-{size} {cls}">
  {#if dot}
    <span class="badge-dot"></span>
  {/if}
  {@render children?.()}
</span>

<style>
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-weight: 500;
    border-radius: 99px;
    white-space: nowrap;
    font-family: var(--font-body);
  }

  .badge-size-sm {
    font-size: 0.7rem;
    padding: 2px 8px;
  }

  .badge-size-md {
    font-size: 0.75rem;
    padding: 3px 10px;
  }

  .badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    flex-shrink: 0;
  }

  .badge-default {
    background: #e2e8f0;
    color: #475569;
  }

  .badge-success {
    background: var(--success-bg);
    color: #059669;
    border: 1px solid var(--success-border);
  }

  .badge-warning {
    background: var(--warning-bg);
    color: #d97706;
    border: 1px solid var(--warning-border);
  }

  .badge-danger {
    background: var(--danger-bg);
    color: #dc2626;
    border: 1px solid var(--danger-border);
  }

  .badge-info {
    background: var(--info-bg);
    color: #2563eb;
    border: 1px solid rgba(59,130,246,0.2);
  }

  .badge-secondary {
    background: var(--secondary-glow);
    color: var(--secondary);
    border: 1px solid rgba(33,150,243,0.2);
  }
</style>
