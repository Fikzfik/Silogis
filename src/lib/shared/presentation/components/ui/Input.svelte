<script lang="ts">
  interface Props {
    type?: string;
    id: string;
    label?: string;
    value: string;
    placeholder?: string;
    error?: string;
    required?: boolean;
  }

  let {
    type = "text",
    id,
    label = "",
    value = $bindable(),
    placeholder = "",
    error = "",
    required = false,
    ...rest
  }: Props = $props();
</script>

<div class="input-group">
  {#if label}
    <label for={id} class="input-label">
      {label}
      {#if required}<span class="required-star">*</span>{/if}
    </label>
  {/if}
  <input
    {type}
    {id}
    bind:value
    {placeholder}
    {required}
    class="input-field"
    class:has-error={!!error}
    {...rest}
  />
  {#if error}
    <p class="error-msg">{error}</p>
  {/if}
</div>

<style>
  .input-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 16px;
    width: 100%;
  }

  .input-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--text-secondary);
  }

  .required-star {
    color: var(--accent);
    margin-left: 2px;
  }

  .input-field {
    background: rgba(17, 24, 39, 0.5);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 12px 16px;
    font-family: inherit;
    font-size: 0.95rem;
    color: var(--text-primary);
    outline: none;
    transition: var(--transition-fast);
  }

  .input-field:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px var(--focus-ring);
    background: rgba(17, 24, 39, 0.8);
  }

  .input-field.has-error {
    border-color: var(--accent);
  }

  .input-field.has-error:focus {
    box-shadow: 0 0 0 3px var(--accent-glow);
  }

  .error-msg {
    font-size: 0.75rem;
    color: var(--accent);
    margin-top: 2px;
  }
</style>
