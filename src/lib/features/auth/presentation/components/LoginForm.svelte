<script lang="ts">
  import { onMount } from "svelte";
  import { authStore } from "../stores/auth.store";
  import { container } from "$lib/infrastructure/di/container";
  import { goto } from "$app/navigation";

  // Svelte 5 Runes for states
  let nipnik = $state("198001010001"); // Default admin credential for testing
  let password = $state("admin123");   // Default admin credential for testing
  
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
  {#if submitError || nipnikError || passwordError || captchaInputError || captchaError}
    <div class="alert alert-error">
      <svg class="alert-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>{submitError || nipnikError || passwordError || captchaInputError || captchaError}</span>
    </div>
  {/if}

  <!-- FORM -->
  <form onsubmit={handleSubmit} class="login-form-horizontal">
    <div class="form-row">
      <!-- Username Field -->
      <div class="input-container">
        <span class="input-icon">👤</span>
        <input
          id="nipnik"
          type="text"
          placeholder="Username"
          bind:value={nipnik}
          class="form-input-field"
          required
        />
      </div>

      <!-- Password Field -->
      <div class="input-container">
        <span class="input-icon">🔒</span>
        <input
          id="password"
          type="password"
          placeholder="Password"
          bind:value={password}
          class="form-input-field"
          required
        />
      </div>

      <!-- Login Button -->
      <button type="submit" class="submit-btn-sso" disabled={$authStore.isLoading}>
        {#if $authStore.isLoading}
          <div class="spinner-sm-white"></div>
        {:else}
          Login
        {/if}
      </button>

      <!-- Lupa Pass Link -->
      <a href="/forgot-password" class="forgot-btn-sso">Lupa Pass</a>
    </div>

    <!-- Captcha Row below -->
    <div class="captcha-row">
      <div class="captcha-image-box">
        {#if captchaLoading}
          <div class="spinner-sm"></div>
        {:else if captchaUrl}
          <img src={captchaUrl} alt="Captcha" />
        {/if}
      </div>
      <button type="button" class="refresh-btn-sso" onclick={fetchCaptcha} title="Refresh Captcha">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
        </svg>
      </button>
      <div class="captcha-input-container">
        <input
          id="captcha"
          type="text"
          placeholder="Inputkan hasil captcha(penjumlahan)"
          bind:value={captchaInput}
          class="captcha-input-field"
          required
        />
      </div>
    </div>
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
  }

  /* Logo Styling */
  .logo-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 32px;
  }

  .logo-img {
    height: 72px;
    width: auto;
    object-fit: contain;
    margin-bottom: 12px;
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

  /* Horizontal Form Layout */
  .login-form-horizontal {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .form-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    width: 100%;
  }

  .input-container {
    position: relative;
    flex: 1.2;
    min-width: 150px;
    display: flex;
    align-items: center;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background-color: #ffffff;
    height: 42px;
    box-sizing: border-box;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .input-container:focus-within {
    border-color: #0284c7;
    box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.12);
  }

  .input-icon {
    position: absolute;
    left: 12px;
    color: #94a3b8;
    font-size: 0.9rem;
  }

  .form-input-field {
    width: 100%;
    height: 100%;
    padding: 10px 10px 10px 36px;
    border: none;
    border-radius: 6px;
    background: transparent;
    font-size: 0.9rem;
    color: #1e293b;
    outline: none;
    box-sizing: border-box;
  }

  .submit-btn-sso {
    flex: 0.7;
    height: 42px;
    min-width: 80px;
    border: none;
    border-radius: 6px;
    background: linear-gradient(135deg, #38bdf8, #0ea5e9);
    color: #ffffff;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 6px -1px rgba(14, 165, 233, 0.2);
    transition: opacity 0.2s;
  }

  .submit-btn-sso:hover {
    opacity: 0.95;
  }

  .forgot-btn-sso {
    flex: 0.7;
    height: 42px;
    min-width: 90px;
    border-radius: 6px;
    background: linear-gradient(135deg, #0284c7, #0369a1);
    color: #ffffff;
    font-weight: 700;
    font-size: 0.9rem;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 6px -1px rgba(2, 132, 199, 0.2);
    transition: opacity 0.2s;
  }

  .forgot-btn-sso:hover {
    opacity: 0.95;
  }

  /* Captcha Row */
  .captcha-row {
    display: flex;
    gap: 10px;
    align-items: center;
    width: 100%;
    margin-top: 4px;
    box-sizing: border-box;
  }

  .captcha-image-box {
    width: 150px;
    height: 42px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    box-sizing: border-box;
  }

  .captcha-image-box img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .refresh-btn-sso {
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background: #ffffff;
    cursor: pointer;
    color: #64748b;
    box-sizing: border-box;
    transition: background-color 0.2s, color 0.2s;
  }

  .refresh-btn-sso:hover {
    background-color: #f1f5f9;
    color: #0f172a;
  }

  .captcha-input-container {
    flex: 2.2;
  }

  .captcha-input-field {
    width: 100%;
    height: 42px;
    padding: 10px 12px;
    box-sizing: border-box;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .captcha-input-field:focus {
    border-color: #0284c7;
    box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.12);
  }

  /* Help Support Box */
  .help-box {
    margin-top: 36px;
    font-size: 0.875rem;
    color: #64748b;
    text-align: center;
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
    padding: 12px;
    border-radius: 6px;
    font-size: 0.85rem;
    margin-bottom: 16px;
    width: 100%;
    box-sizing: border-box;
  }

  .alert-error {
    background-color: rgba(239, 68, 68, 0.08);
    border: 1px solid rgba(239, 68, 68, 0.2);
    color: #b91c1c;
  }

  .alert-icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  /* Spinners */
  .spinner-sm {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(2, 132, 199, 0.2);
    border-top: 2px solid #0284c7;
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

  @media (max-width: 500px) {
    .form-row {
      flex-direction: column;
      align-items: stretch;
    }
    .input-container, .submit-btn-sso, .forgot-btn-sso {
      width: 100%;
      flex: none;
    }
    .captcha-row {
      flex-wrap: wrap;
    }
    .captcha-input-container {
      width: 100%;
      flex: none;
    }
  }
</style>
