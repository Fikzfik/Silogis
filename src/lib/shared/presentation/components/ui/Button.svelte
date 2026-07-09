<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';

  interface Props extends HTMLButtonAttributes {
    variant?: "primary" | "secondary" | "accent";
  }

  let {
    type = "button",
    variant = "primary",
    disabled = false,
    children,
    class: className = "",
    onclick,
    ...rest
  }: Props = $props();
</script>

<button
  {type}
  class="btn {variant} glow-btn {className}"
  {disabled}
  {onclick}
  {...rest}
>
  {@render children?.()}
</button>

<style>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 24px;
    border-radius: 8px;
    font-family: var(--font-heading);
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: var(--transition-fast);
    outline: none;
    gap: 8px;
    width: 100%;
  }

  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .primary {
    background: linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%);
    color: white;
    box-shadow: 0 4px 14px 0 rgba(99, 102, 241, 0.4);
  }

  .primary:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px 0 rgba(99, 102, 241, 0.6);
  }

  .primary:active:not(:disabled) {
    transform: translateY(0);
  }

  .secondary {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
  }

  .secondary:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.1);
    border-color: var(--text-secondary);
  }

  .accent {
    background: linear-gradient(135deg, var(--accent) 0%, #e11d48 100%);
    color: white;
    box-shadow: 0 4px 14px 0 rgba(244, 63, 94, 0.4);
  }

  .accent:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px 0 rgba(244, 63, 94, 0.6);
  }
</style>
