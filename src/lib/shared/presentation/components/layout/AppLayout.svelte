<script lang="ts">
  import Sidebar from './Sidebar.svelte';
  import Navbar from './Navbar.svelte';

  interface Props {
    role: 'admin' | 'driver' | 'user';
    children?: import('svelte').Snippet;
  }

  let { role, children }: Props = $props();
  let collapsed = $state(false);
</script>

<div class="app-shell">
  <Sidebar {role} bind:collapsed />
  <div class="main-content" class:collapsed>
    <Navbar {collapsed} />
    <main class="page-content fade-in">
      {@render children?.()}
    </main>
  </div>
</div>
