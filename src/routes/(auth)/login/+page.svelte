<script lang="ts">
  import LoginForm from "$lib/features/auth/presentation/components/LoginForm.svelte";
</script>

<svelte:head>
  <title>Login - Silogis Unair</title>
</svelte:head>

<div class="login-container">
  <!-- Left Side: Unair Building Image -->
  <div class="image-panel">
    <img src="/unair_building.png" alt="Universitas Airlangga" class="bg-image" />
    <div class="overlay"></div>
    <div class="brand-text">
      <h1>Universitas Airlangga</h1>
      <p>Sistem Informasi Logistik & Peminjaman Kendaraan Operasional.</p>
    </div>
  </div>

  <!-- Right Side: Login Form -->
  <div class="form-panel">
    <!-- Ambient Glow Blobs -->
    <div class="glow-blob glow-blue"></div>
    <div class="glow-blob glow-amber"></div>

    <div class="form-wrapper">
      <LoginForm />
    </div>
  </div>
</div>

<style>
  :global(body) {
    background-color: #f8fafc;
    margin: 0;
    padding: 0;
    overflow: hidden;
  }

  .login-container {
    display: flex;
    min-height: 100vh;
    width: 100vw;
  }

  /* Left Image Panel */
  .image-panel {
    position: relative;
    width: 50%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 60px;
    box-sizing: border-box;
    overflow: hidden;
  }

  .bg-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 1;
  }

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, rgba(30, 90, 150, 0.4) 0%, rgba(20, 60, 110, 0.8) 100%);
    z-index: 2;
  }

  .brand-text {
    position: relative;
    z-index: 3;
    color: #ffffff;
    max-width: 500px;
  }

  .brand-text h1 {
    font-family: var(--font-heading), sans-serif;
    font-size: 2.5rem;
    font-weight: 700;
    margin: 0 0 12px 0;
    color: #ffffff;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .brand-text p {
    font-family: var(--font-body), sans-serif;
    font-size: 1.1rem;
    line-height: 1.6;
    margin: 0;
    opacity: 0.9;
  }

  /* Right Form Panel with Ambient Glow */
  .form-panel {
    position: relative;
    width: 50%;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f8fafc;
    overflow: hidden;
    padding: 40px;
    box-sizing: border-box;
  }

  .glow-blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    z-index: 1;
    pointer-events: none;
    opacity: 0.6;
  }

  .glow-blue {
    top: -10%;
    right: -10%;
    width: 350px;
    height: 350px;
    background: radial-gradient(circle, rgba(14, 165, 233, 0.3) 0%, rgba(14, 165, 233, 0) 70%);
  }

  .glow-amber {
    bottom: -10%;
    left: -10%;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, rgba(245, 158, 11, 0) 70%);
  }

  .form-wrapper {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 380px; /* Reduced from 400px to make it even more compact */
  }

  @media (max-width: 900px) {
    .image-panel {
      display: none;
    }
    .form-panel {
      width: 100%;
      padding: 24px;
    }
    .form-wrapper {
      max-width: 360px;
    }
  }
</style>
