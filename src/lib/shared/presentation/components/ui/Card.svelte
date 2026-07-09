<script lang="ts">
  interface Props {
    children?: import('svelte').Snippet;
    class?: string;
  }

  let { children, class: className = "" }: Props = $props();
</script>

<div class="card glass-panel {className}">
  {@render children?.()}
</div>

<style>
  .card {
    padding: 24px;
    border-radius: 16px;
    transition: var(--transition-normal);
  }
  .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px -10px rgba(99, 102, 241, 0.3);
    border-color: rgba(99, 102, 241, 0.25);
  }
</style>
