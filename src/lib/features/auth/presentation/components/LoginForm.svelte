<script lang="ts">
  import { authStore } from "../stores/auth.store";
  import { container } from "$lib/infrastructure/di/container";
  import { goto } from "$app/navigation";

  // Svelte 5 Runes for states
  let nipnik = $state("198001010001"); // Default admin credential for testing
  let password = $state("admin123");   // Default admin credential for testing
  let rememberMe = $state(false);
  let showPassword = $state(false);
  
  let nipnikError = $state("");
  let passwordError = $state("");
  let submitError = $state("");

  import { onMount } from "svelte";

  let captchaUrl = $state("");
  let captchaSessionId = $state("");
  let captchaInput = $state("");
  let captchaLoading = $state(false);
  let captchaError = $state("");
  let captchaInputError = $state("");

  async function fetchCaptcha() {
    captchaLoading = true;
    captchaError = "";
    captchaInputError = "";
    try {
      const res = await fetch("http://127.0.0.1:3000/v1/generate-captcha");
      if (res.ok) {
        const body = await res.json();
        if (body && body.data) {
          if (body.data.url.includes("upstream.example.com") || body.data.url.includes("example.com")) {
            // Upstream URL is dummy, load a high-quality visual placeholder for mockup
            captchaUrl = "https://placehold.co/180x42/e2e8f0/0f172a?text=UNAIR+99";
          } else {
            captchaUrl = body.data.url;
          }
          captchaSessionId = body.data.session_id;
        } else {
          captchaError = "Format response salah";
        }
      } else {
        const body = await res.json();
        captchaError = body.errors || `Error ${res.status}`;
        // Fallback placeholder for visual display since upstream returns error
        captchaUrl = "https://placehold.co/180x42/fee2e2/991b1b?text=UNAIR+99";
        captchaSessionId = "error-fallback";
      }
    } catch (e: any) {
      captchaError = "Gagal menghubungi backend API";
      // Fallback placeholder for visual testing when backend is offline
      captchaUrl = "https://placehold.co/180x42/e2e8f0/0f172a?text=UNAIR+99";
      captchaSessionId = "mock-session-id";
    } finally {
      captchaLoading = false;
    }
  }

  onMount(() => {
    fetchCaptcha();
  });

  async function handleSubmit(event: Event) {
    event.preventDefault();
    
    // Reset errors
    nipnikError = "";
    passwordError = "";
    submitError = "";
    
    // Basic validation
    if (!nipnik) {
      nipnikError = "NIP / NIK wajib diisi";
      return;
    }
    if (!password) {
      passwordError = "Password wajib diisi";
      return;
    }
    if (!captchaInput) {
      captchaInputError = "Captcha wajib diisi";
      return;
    }

    authStore.setLoading(true);
    
    const loginUseCase = container.getLoginUseCase();
    const result = await loginUseCase.execute({ nipnik, password });
    
    if (result.isSuccess) {
      authStore.setUser(result.value);
      // Navigate to correct dashboard based on role
      goto(result.value.dashboardRoute);
    } else {
      submitError = result.error;
      authStore.setError(result.error);
    }
  }
</script>

<div class="login-wrapper">
  <!-- LOGO SECTION -->
  <div class="logo-box">
    <img src="/logo_unair.png" alt="Logo Universitas Airlangga" class="logo-img" />
    <div class="logo-text">SILOGIS</div>
  </div>

  <!-- TITLE & SUBTITLE -->
  <h2 class="welcome-title">Welcome To Silogis Unair</h2>
  <p class="welcome-subtitle">Sign in to your account</p>

  <!-- ERROR ALERT -->
  {#if submitError}
    <div class="alert alert-error">
      <svg class="alert-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>{submitError}</span>
    </div>
  {/if}

  <!-- FORM -->
  <form onsubmit={handleSubmit} class="login-form">
    <!-- NIP / NIK FIELD -->
    <div class="form-group">
      <label for="nipnik" class="form-label">NIP / NIK</label>
      <div class="input-container" class:has-error={!!nipnikError}>
        <span class="input-icon">
          <!-- ID Card Icon -->
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2" ry="2"/>
            <line x1="7" y1="8" x2="17" y2="8"/>
            <line x1="7" y1="12" x2="11" y2="12"/>
            <line x1="7" y1="16" x2="13" y2="16"/>
          </svg>
        </span>
        <input
          id="nipnik"
          type="text"
          placeholder="Enter your ID"
          bind:value={nipnik}
          class="form-input-field"
        />
      </div>
      {#if nipnikError}
        <span class="error-msg">{nipnikError}</span>
      {/if}
    </div>

    <!-- PASSWORD FIELD -->
    <div class="form-group">
      <label for="password" class="form-label">Password</label>
      <div class="input-container" class:has-error={!!passwordError}>
        <span class="input-icon">
          <!-- Lock Icon -->
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </span>
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="••••••••"
          bind:value={password}
          class="form-input-field password-input"
        />
        <button
          type="button"
          class="toggle-password-btn"
          onclick={() => showPassword = !showPassword}
          aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
        >
          {#if showPassword}
            <!-- Eye Off Icon -->
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
              <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
          {:else}
            <!-- Eye Icon -->
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          {/if}
        </button>
      </div>
      {#if passwordError}
        <span class="error-msg">{passwordError}</span>
      {/if}
    </div>

    <!-- CAPTCHA FIELD -->
    <div class="form-group">
      <label for="captcha" class="form-label">Verifikasi Captcha</label>
      <div class="captcha-wrapper" style="display: flex; gap: 12px; align-items: center; margin-bottom: 8px;">
        <div class="captcha-img-box" style="flex: 1; height: 42px; border: 1px solid #cbd5e1; border-radius: 6px; overflow: hidden; display: flex; align-items: center; justify-content: center; background: #ffffff; position: relative;">
          {#if captchaLoading}
            <div class="spinner-sm"></div>
          {:else if captchaUrl}
            <img src={captchaUrl} alt="Captcha" style="width: 100%; height: 100%; object-fit: contain;" />
          {:else}
            <span style="font-size: 0.75rem; color: #64748b;">No Captcha</span>
          {/if}
        </div>
        <button type="button" class="btn-refresh" onclick={fetchCaptcha} style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; border: 1px solid #cbd5e1; border-radius: 6px; background: #ffffff; cursor: pointer; color: #475569;" title="Refresh Captcha">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
          </svg>
        </button>
      </div>
      {#if captchaError}
        <span style="font-size: 0.75rem; color: #b91c1c; margin-bottom: 6px; display: block;">* {captchaError}</span>
      {/if}
      <div class="input-container" class:has-error={!!captchaInputError}>
        <span class="input-icon">
          <!-- Shield Check Icon -->
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <polyline points="9 11 11 13 15 9"/>
          </svg>
        </span>
        <input
          id="captcha"
          type="text"
          placeholder="Ketik kode captcha diatas"
          bind:value={captchaInput}
          class="form-input-field"
        />
      </div>
      {#if captchaInputError}
        <span class="error-msg">{captchaInputError}</span>
      {/if}
    </div>

    <!-- REMEMBER ME & FORGOT PASSWORD -->
    <div class="form-options">
      <label class="remember-me-label">
        <input type="checkbox" bind:checked={rememberMe} class="remember-checkbox" />
        <span>Remember me</span>
      </label>
      <a href="/forgot-password" class="forgot-password-link">Forgot password?</a>
    </div>

    <!-- SUBMIT BUTTON -->
    <button type="submit" class="submit-btn" disabled={$authStore.isLoading}>
      {#if $authStore.isLoading}
        <div class="spinner"></div>
        <span>Processing...</span>
      {:else}
        <span>Sign In</span>
      {/if}
    </button>
  </form>

  <!-- HELP LINK -->
  <div class="help-box">
    <span>Having trouble? <a href="/support" class="help-link">Contact IT Support</a></span>
  </div>
</div>

<style>
  .login-wrapper {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #f7fafc;
  }

  /* Logo Styling */
  .logo-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 28px;
  }

  .logo-img {
    height: 80px;
    width: auto;
    object-fit: contain;
    margin-bottom: 12px;
    transition: transform var(--transition-fast, 0.2s) ease;
  }

  .logo-img:hover {
    transform: scale(1.05);
  }

  .logo-text {
    font-family: 'Arial Black', -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 1.6rem;
    font-weight: 900;
    color: #004b87;
    letter-spacing: 0.12em;
    margin-top: -6px;
    text-align: center;
    line-height: 1;
  }

  /* Titles */
  .welcome-title {
    font-family: var(--font-heading), sans-serif;
    font-size: 1.625rem;
    font-weight: 700;
    color: #1e293b;
    margin: 0 0 6px 0;
    text-align: center;
  }

  .welcome-subtitle {
    font-family: var(--font-body), sans-serif;
    font-size: 0.95rem;
    color: #64748b;
    margin: 0 0 32px 0;
    text-align: center;
  }

  /* Form and Inputs */
  .login-form {
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 20px;
  }

  .form-label {
    font-family: var(--font-body), sans-serif;
    font-size: 0.875rem;
    font-weight: 600;
    color: #334155;
    text-align: left;
  }

  .input-container {
    position: relative;
    display: flex;
    align-items: center;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background-color: #ffffff;
    transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
  }

  .input-container:focus-within {
    border-color: #004b87;
    box-shadow: 0 0 0 3px rgba(0, 75, 135, 0.15);
  }

  .input-container.has-error {
    border-color: var(--danger);
  }

  .input-icon {
    position: absolute;
    left: 12px;
    color: #94a3b8;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .form-input-field {
    width: 100%;
    padding: 12px 12px 12px 42px;
    border: none;
    border-radius: 6px;
    background: transparent;
    font-family: var(--font-body), sans-serif;
    font-size: 0.95rem;
    color: #1e293b;
    outline: none;
  }

  .form-input-field.password-input {
    padding-right: 42px;
  }

  .toggle-password-btn {
    position: absolute;
    right: 12px;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    color: #94a3b8;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color var(--transition-fast, 0.2s);
  }

  .toggle-password-btn:hover {
    color: #475569;
  }

  .form-input-field::placeholder {
    color: #94a3b8;
  }

  .error-msg {
    font-size: 0.8rem;
    color: var(--danger);
    margin-top: 2px;
  }

  /* Remember Me & Forgot Password */
  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    font-family: var(--font-body), sans-serif;
    font-size: 0.875rem;
  }

  .remember-me-label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #475569;
    cursor: pointer;
    user-select: none;
  }

  .remember-checkbox {
    width: 16px;
    height: 16px;
    border-radius: 4px;
    border: 1px solid #cbd5e1;
    accent-color: #004b87;
    cursor: pointer;
  }

  .forgot-password-link {
    color: #004b87;
    font-weight: 600;
    text-decoration: none;
  }

  .forgot-password-link:hover {
    text-decoration: underline;
  }

  /* Submit Button */
  .submit-btn {
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: 6px;
    background-color: #004b87;
    color: #ffffff;
    font-family: var(--font-body), sans-serif;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: background-color var(--transition-fast), transform var(--transition-fast);
  }

  .submit-btn:hover {
    background-color: #003663;
  }

  .submit-btn:active {
    transform: scale(0.98);
  }

  .submit-btn:disabled {
    background-color: #94a3b8;
    cursor: not-allowed;
  }

  /* Alerts */
  .alert {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px;
    border-radius: 6px;
    font-family: var(--font-body), sans-serif;
    font-size: 0.875rem;
    margin-bottom: 16px;
    width: 100%;
    box-sizing: border-box;
  }

  .alert-error {
    background-color: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.25);
    color: #b91c1c;
  }

  .alert-icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  /* Help Support Box */
  .help-box {
    margin-top: 40px;
    font-family: var(--font-body), sans-serif;
    font-size: 0.875rem;
    color: #64748b;
    text-align: center;
  }

  .help-link {
    color: #004b87;
    text-decoration: none;
    font-weight: 500;
  }

  .help-link:hover {
    text-decoration: underline;
  }

  /* Spinner */
  .spinner {
    width: 18px;
    height: 18px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top: 2px solid #ffffff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  .spinner-sm {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(0, 75, 135, 0.2);
    border-top: 2px solid #004b87;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  .btn-refresh:hover {
    background-color: #f1f5f9 !important;
    color: #1e293b !important;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
</style>
