<script lang="ts">
  import AppLayout from '$lib/shared/presentation/components/layout/AppLayout.svelte';
  interface Props {
    children?: import('svelte').Snippet;
  }
  let { children }: Props = $props();
</script>

<AppLayout role="driver">
  {@render children?.()}
</AppLayout>
