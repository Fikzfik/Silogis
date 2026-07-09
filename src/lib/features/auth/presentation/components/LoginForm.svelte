<script lang="ts">
  import { onMount } from "svelte";
  import { authStore } from "../stores/auth.store";
  import { container } from "$lib/infrastructure/di/container";
  import { goto } from "$app/navigation";

  // Svelte 5 Runes for states
  let nipnik = $state("198001010001"); // Default admin credential for testing
  let password = $state("admin123");   // Default admin credential for testing
  let showPassword = $state(false);

  let nipnikError = $state("");
  let passwordError = $state("");
  let submitError = $state("");

  // Captcha states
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
            // Load visual placeholder for mockup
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
        captchaUrl = "https://placehold.co/180x42/fee2e2/991b1b?text=UNAIR+99";
        captchaSessionId = "error-fallback";
      }
    } catch (e: any) {
      captchaError = "Gagal menghubungi backend API";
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
    captchaInputError = "";
    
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

<div class="login-card">
  <!-- LOGO SECTION -->
  <div class="logo-box">
    <img src="/logo_unair.png" alt="Logo Universitas Airlangga" class="logo-img" />
    <div class="logo-text">SILOGIS</div>
  </div>

  <!-- TITLE & SUBTITLE -->
  <h2 class="welcome-title">Welcome To Silogis Unair</h2>
  <p class="welcome-subtitle">Sign in to your account</p>

  <!-- ERROR ALERT -->
  {#if submitError || nipnikError || passwordError || captchaInputError || captchaError}
    <div class="alert alert-error">
      <svg class="alert-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>{submitError || nipnikError || passwordError || captchaInputError || captchaError}</span>
    </div>
  {/if}

  <!-- FORM -->
  <form onsubmit={handleSubmit} class="login-form-vertical">
    <!-- Username Field -->
    <div class="input-group">
      <label for="nipnik" class="input-label">NIP / NIK / Username</label>
      <div class="input-container">
        <span class="input-icon">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </span>
        <input
          id="nipnik"
          type="text"
          placeholder="Masukkan NIP / NIK"
          bind:value={nipnik}
          class="form-input-field"
          required
        />
      </div>
    </div>

    <!-- Password Field -->
    <div class="input-group">
      <label for="password" class="input-label">Password</label>
      <div class="input-container">
        <span class="input-icon">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="••••••••"
          bind:value={password}
          class="form-input-field password-input"
          required
        />
        <button
          type="button"
          class="toggle-password-btn"
          onclick={() => showPassword = !showPassword}
          aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
        >
          {#if showPassword}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          {:else}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          {/if}
        </button>
      </div>
    </div>

    <!-- Captcha Section -->
    <div class="input-group captcha-group">
      <label for="captcha" class="input-label">Captcha Verification</label>
      <div class="captcha-row">
        <!-- Captcha Image Box -->
        <div class="captcha-image-box">
          {#if captchaLoading}
            <div class="spinner-sm"></div>
          {:else if captchaUrl}
            <img src={captchaUrl} alt="Captcha" />
          {/if}
        </div>
        <!-- Refresh Button -->
        <button type="button" class="refresh-btn-sso" onclick={fetchCaptcha} title="Refresh Captcha">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
          </svg>
        </button>
        <!-- Captcha Input Container -->
        <div class="input-container captcha-input-container">
          <span class="input-icon">🔢</span>
          <input
            id="captcha"
            type="text"
            placeholder="Hasil captcha"
            bind:value={captchaInput}
            class="form-input-field captcha-input"
            required
          />
        </div>
      </div>
    </div>

    <!-- Submit Button -->
    <button type="submit" class="submit-btn-sso" disabled={$authStore.isLoading}>
      {#if $authStore.isLoading}
        <div class="spinner-sm-white"></div>
        <span style="margin-left: 8px;">Sign In...</span>
      {:else}
        Sign In
      {/if}
    </button>

    <!-- Links row -->
    <div class="form-links">
      <a href="/forgot-password" class="forgot-link">Lupa Password?</a>
    </div>
  </form>

  <!-- HELP LINK -->
  <div class="help-box">
    <span>Having trouble? <a href="/support" class="help-link">Contact IT Support</a></span>
  </div>
</div>

<style>
  /* Premium Glassmorphic Card Container */
  .login-card {
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(20px) saturate(160%);
    -webkit-backdrop-filter: blur(20px) saturate(160%);
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 16px;
    padding: 32px 28px 24px 28px;
    box-shadow: 
      0 12px 40px -12px rgba(0, 75, 135, 0.12),
      0 2px 6px rgba(0, 0, 0, 0.03),
      inset 0 1px 0 rgba(255, 255, 255, 0.6);
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes slideUpFade {
    from {
      opacity: 0;
      transform: translateY(16px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Logo Styling */
  .logo-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
  }

  .logo-img {
    height: 64px;
    width: auto;
    object-fit: contain;
    margin-bottom: 10px;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .logo-img:hover {
    transform: scale(1.08);
  }

  .logo-text {
    font-family: 'Arial Black', -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 1.5rem;
    font-weight: 900;
    color: #004b87;
    letter-spacing: 0.1em;
    margin-top: -4px;
    text-align: center;
    line-height: 1;
  }

  /* Titles */
  .welcome-title {
    font-family: var(--font-heading), sans-serif;
    font-size: 1.4rem;
    font-weight: 700;
    color: #1e293b;
    margin: 0 0 4px 0;
    text-align: center;
    letter-spacing: -0.01em;
  }

  .welcome-subtitle {
    font-family: var(--font-body), sans-serif;
    font-size: 0.875rem;
    color: #64748b;
    margin: 0 0 24px 0;
    text-align: center;
  }

  /* Vertical Form Layout */
  .login-form-vertical {
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .input-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 16px;
    width: 100%;
  }

  .captcha-group {
    margin-bottom: 20px;
  }

  .input-label {
    font-family: var(--font-body), sans-serif;
    font-size: 0.775rem;
    font-weight: 650;
    color: #475569;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-align: left;
  }

  /* Compact Input Container */
  .input-container {
    position: relative;
    display: flex;
    align-items: center;
    border: 1px solid rgba(203, 213, 225, 0.8);
    border-radius: 8px;
    background-color: rgba(255, 255, 255, 0.7);
    height: 38px;
    width: 100%;
    box-sizing: border-box;
    transition: all 0.2s ease;
  }

  .input-container:focus-within {
    border-color: #0ea5e9;
    box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.12);
    background-color: #ffffff;
  }

  .input-icon {
    position: absolute;
    left: 10px;
    color: #94a3b8;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .form-input-field {
    width: 100%;
    height: 100%;
    padding: 8px 10px 8px 34px;
    border: none;
    border-radius: 8px;
    background: transparent;
    font-family: var(--font-body), sans-serif;
    font-size: 0.875rem;
    color: #1e293b;
    outline: none;
    box-sizing: border-box;
  }

  .password-input {
    padding-right: 36px;
  }

  .toggle-password-btn {
    position: absolute;
    right: 10px;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    color: #94a3b8;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s;
  }

  .toggle-password-btn:hover {
    color: #475569;
  }

  .form-input-field::placeholder {
    color: #94a3b8;
    opacity: 0.7;
  }

  /* Captcha visual row */
  .captcha-row {
    display: grid;
    grid-template-columns: 140px 38px 1fr;
    gap: 8px;
    align-items: center;
    width: 100%;
    box-sizing: border-box;
  }

  .captcha-image-box {
    height: 38px;
    border: 1px solid rgba(203, 213, 225, 0.8);
    border-radius: 8px;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    box-sizing: border-box;
  }

  .captcha-image-box img {
    height: 100%;
    width: auto;
    object-fit: contain;
  }

  .refresh-btn-sso {
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(203, 213, 225, 0.8);
    border-radius: 8px;
    background: #ffffff;
    cursor: pointer;
    color: #64748b;
    box-sizing: border-box;
    transition: all 0.2s;
  }

  .refresh-btn-sso:hover {
    background-color: #f1f5f9;
    color: #0ea5e9;
    border-color: #0ea5e9;
  }

  .captcha-input-container {
    height: 38px;
  }

  .captcha-input {
    padding-left: 32px;
  }

  /* Submit Button */
  .submit-btn-sso {
    width: 100%;
    height: 40px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(135deg, #0ea5e9, #0284c7);
    color: #ffffff;
    font-family: var(--font-body), sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.2);
    transition: all 0.2s ease;
    margin-top: 4px;
  }

  .submit-btn-sso:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(14, 165, 233, 0.28);
    opacity: 0.95;
  }

  .submit-btn-sso:active {
    transform: translateY(0);
  }

  .submit-btn-sso:disabled {
    background: #cbd5e1;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }

  /* Links & support box */
  .form-links {
    display: flex;
    justify-content: center;
    margin-top: 14px;
  }

  .forgot-link {
    font-family: var(--font-body), sans-serif;
    font-size: 0.8rem;
    color: #0284c7;
    text-decoration: none;
    font-weight: 600;
    transition: color 0.2s;
  }

  .forgot-link:hover {
    color: #0369a1;
    text-decoration: underline;
  }

  .help-box {
    margin-top: 24px;
    font-family: var(--font-body), sans-serif;
    font-size: 0.775rem;
    color: #64748b;
    text-align: center;
    border-top: 1px solid rgba(226, 232, 240, 0.8);
    padding-top: 16px;
  }

  .help-link {
    color: #0284c7;
    text-decoration: none;
    font-weight: 600;
  }

  .help-link:hover {
    text-decoration: underline;
  }

  /* Alerts */
  .alert {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    border-radius: 8px;
    font-family: var(--font-body), sans-serif;
    font-size: 0.8rem;
    margin-bottom: 16px;
    width: 100%;
    box-sizing: border-box;
    line-height: 1.4;
  }

  .alert-error {
    background-color: rgba(239, 68, 68, 0.06);
    border: 1px solid rgba(239, 68, 68, 0.18);
    color: #b91c1c;
  }

  .alert-icon {
    width: 15px;
    height: 15px;
    flex-shrink: 0;
  }

  /* Spinners */
  .spinner-sm {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(14, 165, 233, 0.2);
    border-top: 2px solid #0ea5e9;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  .spinner-sm-white {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top: 2px solid #ffffff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
</style>
