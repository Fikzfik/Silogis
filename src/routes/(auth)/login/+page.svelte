<script lang="ts">
  import { onMount } from "svelte";
  import { authStore } from "$lib/features/auth/presentation/stores/auth.store";
  import { container } from "$lib/infrastructure/di/container";
  import { goto } from "$app/navigation";

  // Form inputs
  let nipnik = $state("198001010001");
  let password = $state("admin123");
  let captchaInput = $state("");

  // Error states
  let nipnikError = $state("");
  let passwordError = $state("");
  let captchaInputError = $state("");
  let submitError = $state("");

  // Captcha states
  let captchaUrl = $state("");
  let captchaSessionId = $state("");
  let captchaLoading = $state(false);
  let captchaError = $state("");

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
    
    nipnikError = "";
    passwordError = "";
    submitError = "";
    captchaInputError = "";
    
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
      goto(result.value.dashboardRoute);
    } else {
      submitError = result.error;
      authStore.setError(result.error);
    }
  }
</script>

<svelte:head>
  <title>Login - Silogis Unair</title>
</svelte:head>

<div class="sso-page">
  <!-- TOP BANNER -->
  <header class="sso-header">
    <div class="header-yellow">
      <div class="unair-logo-container">
        <img src="/logo_unair.png" alt="UNAIR Logo" class="unair-logo-img" />
        <div class="unair-logo-text">
          <span class="uni-name">UNIVERSITAS AIRLANGGA</span>
        </div>
      </div>
    </div>
    <div class="header-blue">
      <div class="partner-logos">
        <div class="partner-item label-km">Kampus Merdeka</div>
        <div class="partner-item label-qs">TOP #287 QS World</div>
        <div class="partner-item label-su">SMART University</div>
        <div class="partner-item label-zi">ZONA INTEGRITAS</div>
      </div>
    </div>
  </header>

  <!-- MAIN BODY CONTAINER -->
  <main class="sso-main-container">
    <div class="sso-content-grid">
      <!-- LEFT SECTION: SSO Logo, Form, Footer -->
      <div class="left-section">
        <div class="brand-box">
          <h1 class="sso-title">SSO</h1>
          <p class="sso-subtitle">UNIVERSITAS AIRLANGGA</p>
        </div>

        <!-- ERROR MESSAGE -->
        {#if submitError || nipnikError || passwordError || captchaInputError || captchaError}
          <div class="sso-alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>{submitError || nipnikError || passwordError || captchaInputError || captchaError}</span>
          </div>
        {/if}

        <!-- FORM ROW -->
        <form onsubmit={handleSubmit} class="sso-form">
          <div class="sso-form-row">
            <div class="form-input-wrapper">
              <span class="field-icon">👤</span>
              <input type="text" bind:value={nipnik} placeholder="Username" class="sso-input" required />
            </div>
            <div class="form-input-wrapper">
              <span class="field-icon">🔒</span>
              <input type="password" bind:value={password} placeholder="Password" class="sso-input" required />
            </div>
            <button type="submit" class="btn-sso-submit" disabled={$authStore.isLoading}>
              {#if $authStore.isLoading}
                <div class="spinner-sm-white"></div>
              {:else}
                Login
              {/if}
            </button>
            <a href="/forgot-password" class="btn-sso-forgot">Lupa Pass</a>
          </div>

          <!-- CAPTCHA ROW -->
          <div class="sso-captcha-row">
            <div class="captcha-img-box">
              {#if captchaLoading}
                <div class="spinner-sm"></div>
              {:else if captchaUrl}
                <img src={captchaUrl} alt="Captcha" />
              {/if}
            </div>
            <button type="button" class="btn-captcha-refresh" onclick={fetchCaptcha} title="Refresh Captcha">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
              </svg>
            </button>
            <div class="captcha-input-wrapper">
              <input type="text" bind:value={captchaInput} placeholder="Inputkan hasil captcha(penjumlahan)" class="sso-input-captcha" required />
            </div>
          </div>
        </form>

        <!-- SOCIAL ICONS -->
        <div class="sso-social-row">
          <a href="#" class="social-icon">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          </a>
          <a href="#" class="social-icon">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
          </a>
          <a href="#" class="social-icon">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </a>
          <a href="#" class="social-icon">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="#" class="social-icon">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.045 15.045 0 0 1-6.59-6.59l2.2-2.2c.28-.27.36-.67.25-1.02A11.36 11.36 0 0 1 8.54 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c-.01-.55-.46-1.12-1.02-1.12z"/></svg>
          </a>
        </div>

        <footer class="sso-footer">
          <p>Copyright © 2023 Universitas Airlangga. v1.2.4</p>
        </footer>
      </div>

      <!-- RIGHT SECTION: Graphic/Mockup of UNAIR Rectorate -->
      <div class="right-section">
        <div class="grid-decor"></div>
        <div class="blob-wrapper">
          <div class="sso-blob"></div>
          <img src="/unair_building.png" alt="Rektorat Universitas Airlangga" class="rectorate-img" />
        </div>
      </div>
    </div>
  </main>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    background-color: #ffffff;
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #1e293b;
    overflow-x: hidden;
  }

  .sso-page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100vw;
    background-color: #ffffff;
    background-size: 32px 32px;
    background-image:
      linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px);
    box-sizing: border-box;
  }

  /* TOP BANNER */
  .sso-header {
    display: flex;
    height: 90px;
    width: 100%;
    position: relative;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
    z-index: 10;
  }

  .header-yellow {
    width: 48%;
    background-color: #ffc709;
    clip-path: polygon(0 0, 100% 0, 90% 100%, 0 100%);
    display: flex;
    align-items: center;
    padding-left: 5%;
    z-index: 2;
  }

  .header-blue {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 60%;
    background-color: #0b2240;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 5%;
    z-index: 1;
  }

  .unair-logo-container {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .unair-logo-img {
    height: 52px;
    width: auto;
  }

  .unair-logo-text {
    display: flex;
    flex-direction: column;
  }

  .uni-name {
    font-size: 1.15rem;
    font-weight: 800;
    color: #0b2240;
    letter-spacing: 0.05em;
  }

  .partner-logos {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .partner-item {
    font-size: 0.75rem;
    font-weight: 700;
    color: #ffffff;
    padding: 6px 14px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  .label-km {
    background-color: rgba(255, 199, 9, 0.15);
    border-color: #ffc709;
    color: #ffc709;
  }

  .label-qs {
    background-color: #d4af37;
    border-color: #d4af37;
    color: #000;
  }

  /* MAIN CONTAINER */
  .sso-main-container {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px 5%;
    box-sizing: border-box;
    width: 100%;
  }

  .sso-content-grid {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    width: 100%;
    max-width: 1200px;
    align-items: center;
    gap: 40px;
  }

  /* LEFT SECTION */
  .left-section {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-right: 20px;
  }

  .brand-box {
    margin-bottom: 30px;
  }

  .sso-title {
    font-family: sans-serif;
    font-size: 6.5rem;
    font-weight: 900;
    color: #ffc709;
    margin: 0;
    line-height: 1;
    letter-spacing: -0.02em;
    text-shadow: 2px 2px 0px #0b2240;
  }

  .sso-subtitle {
    font-size: 1.4rem;
    font-weight: 800;
    color: #0b2240;
    margin: 2px 0 0 0;
    letter-spacing: 0.12em;
  }

  /* SSO FORM */
  .sso-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    max-width: 700px;
  }

  .sso-form-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    width: 100%;
  }

  .form-input-wrapper {
    position: relative;
    flex: 1;
    min-width: 180px;
  }

  .field-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1rem;
    color: #94a3b8;
  }

  .sso-input {
    width: 100%;
    padding: 10px 12px 10px 36px;
    box-sizing: border-box;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.9rem;
    background-color: #ffffff;
    color: #334155;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .sso-input:focus {
    border-color: #0284c7;
    box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
  }

  .btn-sso-submit {
    padding: 10px 24px;
    border: none;
    border-radius: 6px;
    background-color: #0ea5e9;
    color: #ffffff;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 0.2s;
    min-width: 90px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .btn-sso-submit:hover {
    background-color: #0284c7;
  }

  .btn-sso-forgot {
    padding: 10px 20px;
    border-radius: 6px;
    background-color: #0284c7;
    color: #ffffff;
    font-size: 0.95rem;
    font-weight: 700;
    text-decoration: none;
    text-align: center;
    transition: background-color 0.2s;
  }

  .btn-sso-forgot:hover {
    background-color: #0369a1;
  }

  /* CAPTCHA ROW */
  .sso-captcha-row {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-top: 4px;
    width: 100%;
  }

  .captcha-img-box {
    width: 180px;
    height: 42px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .captcha-img-box img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .btn-captcha-refresh {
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
    transition: background-color 0.2s, color 0.2s;
  }

  .btn-captcha-refresh:hover {
    background-color: #f1f5f9;
    color: #0f172a;
  }

  .captcha-input-wrapper {
    flex: 1;
    max-width: 320px;
  }

  .sso-input-captcha {
    width: 100%;
    padding: 10px 12px;
    box-sizing: border-box;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .sso-input-captcha:focus {
    border-color: #0284c7;
    box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
  }

  /* SOCIAL ICONS */
  .sso-social-row {
    display: flex;
    gap: 14px;
    margin-top: 36px;
  }

  .social-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: #f1f5f9;
    color: #475569;
    transition: background-color 0.2s, color 0.2s, transform 0.2s;
  }

  .social-icon:hover {
    background-color: #0284c7;
    color: #ffffff;
    transform: translateY(-2px);
  }

  /* FOOTER */
  .sso-footer {
    margin-top: 40px;
    font-size: 0.8125rem;
    color: #94a3b8;
  }

  .sso-footer p {
    margin: 0;
  }

  /* ALERTS */
  .sso-alert {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    background-color: #fee2e2;
    border: 1px solid #fecaca;
    color: #991b1b;
    border-radius: 6px;
    font-size: 0.85rem;
    margin-bottom: 20px;
    max-width: 700px;
    box-sizing: border-box;
  }

  /* RIGHT SECTION */
  .right-section {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    min-height: 400px;
  }

  .grid-decor {
    position: absolute;
    width: 350px;
    height: 350px;
    background-image: radial-gradient(#ffc709 2px, transparent 2px);
    background-size: 24px 24px;
    opacity: 0.45;
    z-index: 1;
  }

  .blob-wrapper {
    position: relative;
    width: 380px;
    height: 380px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }

  .sso-blob {
    position: absolute;
    width: 340px;
    height: 340px;
    background: linear-gradient(135deg, #0284c7, #0b2240);
    border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%;
    animation: blobMorph 10s infinite alternate ease-in-out;
  }

  .rectorate-img {
    position: relative;
    max-width: 320px;
    height: auto;
    z-index: 3;
    filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.25));
  }

  /* ANIMATIONS */
  @keyframes blobMorph {
    0% {
      border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%;
    }
    100% {
      border-radius: 70% 30% 52% 48% / 60% 40% 60% 40%;
    }
  }

  /* spinners */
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

  /* RESPONSIVE DESIGN */
  @media (max-width: 900px) {
    .sso-header {
      height: 70px;
    }
    .header-yellow {
      width: 100%;
      clip-path: none;
    }
    .header-blue {
      display: none;
    }
    .sso-content-grid {
      grid-template-columns: 1fr;
      gap: 30px;
    }
    .right-section {
      display: none;
    }
    .sso-title {
      font-size: 4.5rem;
    }
    .sso-form-row {
      flex-direction: column;
      align-items: stretch;
    }
    .btn-sso-submit, .btn-sso-forgot {
      width: 100%;
    }
    .sso-captcha-row {
      flex-wrap: wrap;
    }
    .captcha-input-wrapper {
      max-width: 100%;
      width: 100%;
    }
  }
</style>
