# SvelteKit + TypeScript Clean Architecture (Template Panduan)

Dokumen ini menjelaskan arsitektur sistem, struktur folder, aturan dependensi, dan best practices untuk proyek **Silogis** yang dibangun menggunakan **SvelteKit + TypeScript + Vite** dengan pendekatan **Clean Architecture** (Feature-First & DDD Lightweight).

---

## 1. Struktur Folder Lengkap

Berikut adalah struktur folder keseluruhan untuk template arsitektur ini. Struktur ini memisahkan kekhawatiran (*Separation of Concerns*) dan mengorganisasikan kode berdasarkan fitur (*feature-first*) dengan tetap mematuhi aturan routing berbasis folder milik SvelteKit.

```text
silogis/
├── src/
│   ├── lib/                       # SvelteKit alias $lib
│   │   ├── features/              # Feature-First Modules
│   │   │   ├── auth/
│   │   │   │   ├── domain/        # Domain Layer (Enterprise/Business Logic)
│   │   │   │   │   ├── entities/
│   │   │   │   │   └── repositories/  # Port Interfaces
│   │   │   │   ├── application/   # Application Layer (Use Cases)
│   │   │   │   │   ├── use-cases/
│   │   │   │   │   └── dto/
│   │   │   │   ├── infrastructure/# Infrastructure Layer (External Adapters)
│   │   │   │   │   ├── repositories/  # Concrete Implementations
│   │   │   │   │   └── mappers/
│   │   │   │   └── presentation/  # Presentation Layer (UI & State)
│   │   │   │       ├── components/
│   │   │   │       └── stores/
│   │   │   │
│   │   │   └── dashboard/         # Contoh fitur dashboard
│   │   │       ├── domain/
│   │   │       ├── application/
│   │   │       ├── infrastructure/
│   │   │       └── presentation/
│   │   │
│   │   ├── shared/                # Cross-Cutting Concerns / Common Code
│   │   │   ├── domain/            # Base Entity, ValueObject, Result
│   │   │   ├── infrastructure/    # Shared API/HTTP Client, LocalStorage
│   │   │   ├── presentation/      # Common UI components, Layouts, Theme stores
│   │   │   ├── constants/         # Global constants
│   │   │   ├── utils/             # Helper functions & formatters
│   │   │   ├── validation/        # Zod schemas
│   │   │   └── types/             # Shared TypeScript types
│   │   │
│   │   └── infrastructure/
│   │       └── di/                # Dependency Injection (DI) Container
│   │           └── container.ts
│   │
│   ├── routes/                    # SvelteKit File-based Routing
│   │   ├── +layout.svelte         # Global layout (mengimpor global.css)
│   │   ├── +page.svelte           # Root page (redirect ke /login)
│   │   ├── (auth)/                # Route group khusus otentikasi
│   │   │   └── login/
│   │   │       ├── +page.svelte
│   │   │       └── +page.ts
│   │   └── dashboard/
│   │       ├── +page.svelte
│   │       └── +page.ts
│   │
│   ├── app.html                   # HTML template
│   └── app.d.ts                   # SvelteKit global typings
│
├── static/                        # Static assets (images, icons)
├── tests/                         # Integration/E2E tests (Playwright)
├── eslint.config.js
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 2. Penjelasan Setiap Folder

Setiap folder memiliki tanggung jawab (*responsibility*) yang terdefinisi dengan jelas untuk menjaga struktur tetap bersih dan mencegah kebocoran logika bisnis (*business logic leakage*).

### `domain/`
* **Alasan Keberadaan**: Merupakan jantung aplikasi. Folder ini menyimpan aturan bisnis inti (*core business rules*) yang tidak tergantung pada UI, database, framework, atau API eksternal.
* **Tanggung Jawab**: Mendefinisikan model dunia nyata (Entities, Value Objects) dan kontrak bagaimana data tersebut diakses (Repository Interfaces).
* **Boleh Masuk**: Domain Entities, Value Objects, Domain Errors, dan Repository Interfaces (abstrak).
* **Tidak Boleh Masuk**: Pemanggilan fetch/axios, modul UI Svelte, Svelte stores, dependency ke library eksternal (kecuali helper dasar seperti UUID).

### `application/` (Use Cases)
* **Alasan Keberadaan**: Mengorkestrasi aliran data ke dan dari domain. Lapisan ini memproses *user intent* dari presentasi menjadi operasi bisnis konkret.
* **Tanggung Jawab**: Menyediakan fungsionalitas aplikasi melalui Use Cases. Menerima request DTO, memanggil repository, melakukan validasi operasional, dan mengembalikan DTO/Result.
* **Boleh Masuk**: Kelas Use Case, DTO (Data Transfer Object) untuk request/response, validasi skema input (misal skema Zod).
* **Tidak Boleh Masuk**: Detail HTTP request (seperti membaca header), kode render UI, state manajemen UI, database query langsung.

### `infrastructure/`
* **Alasan Keberadaan**: Menghubungkan logika aplikasi dengan dunia luar (database, HTTP API client, local storage, API pihak ketiga).
* **Tanggung Jawab**: Mengimplementasikan interface/kontrak yang ditentukan oleh lapisan Domain. Mengubah respons API mentah menjadi Entitas Domain melalui Mapper.
* **Boleh Masuk**: Implementasi Repository konseptual (misal `ApiAuthRepository`), pemanggilan API Client, Mappers, driver caching, logger adapter.
* **Tidak Boleh Masuk**: Pendefinisian logika bisnis baru (semua harus mengikuti aturan Use Case), Svelte components.

### `presentation/`
* **Alasan Keberadaan**: Tempat interaksi langsung dengan user. Mengambil state dari store dan menampilkannya melalui komponen UI Svelte.
* **Tanggung Jawab**: Menampilkan view, mengumpulkan input user, merespons aksi klik/submit, dan mengelola status tampilan UI lokal.
* **Boleh Masuk**: Svelte Components (`.svelte`), Svelte stores (`writable`), file CSS lokal, event handlers.
* **Tidak Boleh Masuk**: Logika manipulasi basis data, pemanggilan API langsung tanpa Use Case, SQL queries, enkripsi password.

### `shared/`
* **Alasan Keberadaan**: Untuk menampung modul, tipe, dan komponen yang digunakan secara lintas-fitur (*cross-cutting concerns*).
* **Tanggung Jawab**: Menyediakan utilitas umum dan UI kit universal.
* **Boleh Masuk**: Base classes (`Entity`, `ValueObject`), klien HTTP global, komponen UI generic (`Button`, `Card`, `Input`), formatters, tipe data umum.
* **Tidak Boleh Masuk**: Aturan bisnis spesifik fitur tertentu (misal detail skema pembukuan toko, logika perhitungan auth).

---

## 3. Dependency Rule

Aturan utama Clean Architecture adalah **Dependency Rule**: **Dependensi source code hanya boleh mengarah ke dalam (menuju Core/Domain).** Lapisan dalam tidak boleh tahu apa pun tentang lapisan luar.

```mermaid
graph TD
    %% Lapisan Arsitektur
    Presentation[Presentation Layer] --> Application[Application Use Cases]
    Application --> Domain[Domain Layer - Core]
    Infrastructure[Infrastructure Adapters] --> Domain
    Infrastructure -.-> Application

    style Domain fill:#2e1065,stroke:#7c3aed,stroke-width:2px,color:#f5f3ff
    style Application fill:#1e1b4b,stroke:#4f46e5,stroke-width:2px,color:#e0e7ff
    style Infrastructure fill:#062f4f,stroke:#0284c7,stroke-width:2px,color:#e0f2fe
    style Presentation fill:#064e3b,stroke:#059669,stroke-width:2px,color:#ecfdf5
```

### Penjelasan Arah Panah:
1. **Presentation -> Application**: Halaman Svelte atau Svelte Store memanggil Use Case untuk melakukan suatu aksi.
2. **Application -> Domain**: Use Case memanipulasi Domain Entities untuk menjalankan aturan bisnis.
3. **Infrastructure -> Domain**: Kelas Repository konkret di Infrastructure mengimplementasikan port interface yang didefinisikan di dalam Domain. Ini adalah **Dependency Inversion** (DIP).
4. **Presentation/Application tidak bergantung pada Infrastructure**: Mereka hanya bergantung pada interface (port). Kita menyuntikkan (*inject*) implementasi konkret dari luar menggunakan DI Container.

---

## 4. Feature Module (Feature-First)

Untuk menjaga skalabilitas proyek besar yang dikembangkan oleh banyak developer, kita membagi folder berdasarkan **Fitur Bisnis** (screaming architecture), bukan sekadar jenis file teknis.

Setiap fitur memiliki struktur Clean Architecture mini sendiri di dalam `src/lib/features/<feature_name>/`:

```text
features/
├── auth/                       # Fitur Otentikasi
│   ├── domain/                 # Domain Entity (User), Port (IAuthRepository)
│   ├── application/            # Use Case (LoginUseCase, RegisterUseCase)
│   ├── infrastructure/         # ApiAuthRepository, UserMapper
│   └── presentation/           # LoginForm.svelte, auth.store.ts
│
├── inventory/                  # Fitur Inventaris Barang
│   ├── domain/                 # Entity (Item, Stock), Port (IInventoryRepository)
│   ├── application/            # Use Case (CheckStock, AddItemToInventory)
│   ├── infrastructure/         # ApiInventoryRepository, ItemMapper
│   └── presentation/           # InventoryTable.svelte, InventoryCard.svelte
│
└── dashboard/                  # Fitur Dashboard
    ├── domain/                 # Entity (DashboardStats), Port (IDashboardRepository)
    ├── application/            # Use Case (GetDashboardStatsUseCase)
    ├── infrastructure/         # ApiDashboardRepository
    └── presentation/           # StatCard.svelte
```

Dengan cara ini, seorang developer dapat bekerja penuh pada fitur `inventory` tanpa mengganggu atau merusak modul `auth`.

---

## 5. Penempatan Svelte Components

Agar hirarki UI tetap rapi, komponen dikategorikan menjadi beberapa tempat:

| Jenis Komponen | Karakteristik | Lokasi Folder | Contoh |
| :--- | :--- | :--- | :--- |
| **Reusable/Global UI** | Klien murni tanpa status bisnis, sangat fleksibel, diatur lewat props. | `src/lib/shared/presentation/components/ui/` | `Button.svelte`, `Card.svelte`, `Input.svelte`, `Table.svelte`, `Modal.svelte` |
| **Global Layout** | Komponen pembungkus halaman (navbar, sidebar, footer global). | `src/lib/shared/presentation/components/layout/` | `Navbar.svelte`, `Sidebar.svelte`, `DashboardLayout.svelte` |
| **Feature Component** | Komponen terikat logika bisnis spesifik fitur. | `src/lib/features/<feature_name>/presentation/components/` | `LoginForm.svelte`, `InventoryTable.svelte`, `SupplierForm.svelte` |

---

## 6. Stores

Svelte stores digunakan untuk menyimpan state global klien (misal status login, tema aktif, status sidebar).

### Pengorganisasian Stores:
1. **Global/Shared Stores**:
   - `theme.store.ts` (di `src/lib/shared/presentation/stores/`): Menyimpan tema gelap/terang.
   - `ui.store.ts` (di `src/lib/shared/presentation/stores/`): Menyimpan status sidebar (terbuka/tertutup).
2. **Feature Stores**:
   - `auth.store.ts` (di `src/lib/features/auth/presentation/stores/`): Menyimpan state user yang sedang aktif.

### Aturan Penggunaan State (Kapan pakai Store vs Load Function vs Local State):
* **Local State (`$state` di Svelte 5)**: Gunakan secara default untuk state yang hanya dikonsumsi oleh satu komponen (misal input teks form, status modal terbuka terbuka/tidak).
* **Load Function (Data SvelteKit)**: Gunakan untuk data halaman yang diambil dari server pada saat navigasi (seperti data statistik dashboard, detail produk). Data ini cukup diakses lewat `export let data` / props `let { data } = $props()` tanpa perlu dimasukkan ke store eksternal.
* **Store**: Gunakan hanya jika data tersebut dikonsumsi oleh banyak komponen non-hierarkis secara bersamaan dan nilainya dinamis sepanjang sesi (seperti data profile user yang login, keranjang belanja, notifikasi toast global).

---

## 7. Services

Untuk menghindari kebingungan istilah, berikut adalah batasan tanggung jawab masing-masing kelas:

```mermaid
graph LR
    APIClient["API Client (HttpClient)"] --> Repository["Repository"]
    Repository --> UseCase["Use Case"]
    UseCase --> UI["Presentation / UI"]
```

1. **API Client (`HttpClient`)**:
   - Berfungsi sebagai wrapper HTTP (fetch/axios) dasar. Bertanggung jawab terhadap token header, base URL, penanganan error jaringan umum, dan parser JSON.
2. **Repository (Interface & Impl)**:
   - Gerbang data untuk satu konsep agregat domain. Menyembunyikan asal data (apakah dari REST API, GraphQL, LocalStorage, atau Memory). Bertanggung jawab melakukan pemanggilan API Client dan mengembalikan Entitas Domain.
3. **Use Case (Service Logika Aplikasi)**:
   - Memegang alur kontrol bisnis untuk satu skenario spesifik. Di sinilah validasi aturan bisnis terjadi. Use Case memanggil Repository Interface untuk mendapatkan data, melakukan aksi pada entitas, dan memanggil repository kembali untuk menyimpan hasil.

---

## 8. Routing

SvelteKit menggunakan routing berbasis folder di `src/routes/`. Untuk mematuhi Clean Architecture, halaman (`+page.svelte`) dan loader (`+page.ts`) hanya berfungsi sebagai **Bridge** (Jembatan) ke lapisan Application.

### Contoh Implementasi (`src/routes/dashboard/`):

1. **Jembatan Loader (`+page.ts`)**:
   Loader bertugas memicu Use Case untuk mengambil data yang dibutuhkan sebelum halaman dirender.
   ```typescript
   import { container } from "$lib/infrastructure/di/container";
   import type { PageLoad } from "./$types";

   export const load: PageLoad = async () => {
     // 1. Ambil use case dari DI Container
     const getStatsUseCase = container.getDashboardStatsUseCase();
     
     // 2. Jalankan use case
     const stats = await getStatsUseCase.execute();
     
     // 3. Kembalikan data untuk dirender oleh +page.svelte
     return { stats };
   };
   ```

2. **Jembatan View (`+page.svelte`)**:
   Menerima data dari loader dan menampilkannya lewat komponen presentasi.
   ```svelte
   <script lang="ts">
     import Card from "$lib/shared/presentation/components/ui/Card.svelte";
     let { data } = $props(); // Svelte 5 props
   </script>

   <div class="stats-grid">
     <Card>
       <h3>{data.stats.totalProducts}</h3>
       <p>Total Produk</p>
     </Card>
   </div>
   ```

*Dengan cara ini, file routes tetap tipis (thin controller) dan semua logika data/bisnis tetap berada di dalam folder `$lib/features/`.*

---

## 9. Contoh Flow

Berikut adalah visualisasi urutan kejadian ketika seorang user membuka halaman Dashboard:

```mermaid
sequenceDiagram
    actor User
    participant PageSvelte as +page.svelte (UI)
    participant PageTS as +page.ts (Loader)
    participant UseCase as GetDashboardStatsUseCase (Application)
    participant RepoInterface as IDashboardRepository (Domain)
    participant RepoImpl as ApiDashboardRepository (Infrastructure)
    participant HTTP as FetchHttpClient (Shared)
    participant Mapper as DashboardMapper (Infrastructure)

    User->>PageTS: Navigasi ke /dashboard
    activate PageTS
    PageTS->>UseCase: execute()
    activate UseCase
    UseCase->>RepoInterface: getStats()
    activate RepoInterface
    Note over RepoInterface, RepoImpl: Di-resolve lewat DI Container
    RepoInterface->>RepoImpl: getStats()
    activate RepoImpl
    RepoImpl->>HTTP: get("/dashboard/stats")
    activate HTTP
    HTTP-->>RepoImpl: JSON Response DTO
    deactivate HTTP
    RepoImpl->>Mapper: toDomain(dto)
    activate Mapper
    Mapper-->>RepoImpl: DashboardStats Entity
    deactivate Mapper
    RepoImpl-->>RepoInterface: DashboardStats Entity
    deactivate RepoImpl
    RepoInterface-->>UseCase: DashboardStats Entity
    deactivate RepoInterface
    UseCase-->>PageTS: DashboardStats Entity
    deactivate UseCase
    PageTS-->>PageSvelte: Return { stats }
    deactivate PageTS
    activate PageSvelte
    PageSvelte-->>User: Tampilan UI Dashboard (HTML)
    deactivate PageSvelte
```

---

## 10. Folder Shared

Folder `shared` menyimpan berkas yang tidak terikat pada satu bisnis unit fitur saja:

* **`constants/`**: Menyimpan variable konstan global (misal `APP_TITLE`, `STORAGE_KEYS`, pagination limit).
* **`utils/`**: Fungsi pembantu murni (*pure functions*) yang digunakan di banyak tempat (misal `dateFormatter.ts`, `currencyFormatter.ts`, `debounce.ts`).
* **`validation/`**: Skema validasi global yang digunakan lintas fitur (misal validasi ID format UUID, skema validasi file upload).
* **`config/`**: Konfigurasi global aplikasi (misal pengaturan logger, default endpoint).
* **`types/`**: Interface TypeScript umum (misal `PaginationQuery`, `ApiResponse<T>`).
* **`hooks/`**: Custom Svelte/Vite hooks yang digunakan bersama di presentasi (jika ada).

---

## 11. Naming Convention

Konsistensi penamaan membantu tim developer besar untuk langsung memahami peran dari sebuah file secara visual.

| Item | Aturan Penamaan | Contoh |
| :--- | :--- | :--- |
| **Folder** | `kebab-case` | `inventory-management`, `value-objects` |
| **Domain Entity** | `PascalCase` | `User.ts`, `Product.ts`, `Supplier.ts` |
| **Value Object** | `PascalCase` | `Email.ts`, `Money.ts` |
| **Svelte Component** | `PascalCase.svelte` | `Button.svelte`, `LoginForm.svelte` |
| **Repository Port (Interface)**| `IPascalCase.ts` | `IAuthRepository.ts`, `IInventoryRepository.ts` |
| **Repository Impl** | `PascalCase.ts` | `ApiAuthRepository.ts`, `LocalStorageAuthRepository.ts` |
| **Use Case** | `PascalCase.ts` (menggunakan kata kerja) | `LoginUseCase.ts`, `GetDashboardStatsUseCase.ts` |
| **DTO** | `PascalCase.dto.ts` | `LoginRequest.dto.ts`, `LoginResponse.dto.ts` |
| **Mapper** | `PascalCaseMapper.ts` atau `PascalCase.ts` di folder mappers | `UserMapper.ts`, `ProductMapper.ts` |
| **Store** | `camelCase.store.ts` | `auth.store.ts`, `theme.store.ts` |

---

## 12. Best Practices SvelteKit

### Penggunaan Loader (`+page.ts` vs `+page.server.ts`)
* Gunakan `+page.ts` (Universal Load) secara default karena berjalan baik di client maupun server (SSR), membuat navigasi transisi terasa sangat cepat.
* Gunakan `+page.server.ts` (Server Load) **HANYA JIKA** Anda perlu mengakses environment variables rahasia (seperti API key privat), terhubung langsung ke database server, atau melakukan pembacaan cookie server secara langsung.

### Penggunaan Layout (`+layout.ts` vs `+layout.svelte`)
* Gunakan `+layout.svelte` untuk menyusun template UI global (navbar, footer, global CSS, state root).
* Gunakan `+layout.ts` jika Anda perlu memuat data awal yang dikonsumsi oleh seluruh sub-halaman di bawah layout tersebut (misalnya memuat status autentikasi user aktif secara global).

### Authentication & Protected Routes
* Lakukan pengecekan otentikasi di level server menggunakan file `src/hooks.server.ts`. 
* Periksa rute yang dituju pada fungsi `handle`. Jika rute tersebut butuh otentikasi (misal `/dashboard`) dan session token tidak ada, lakukan redirect instan di sisi server menggunakan `throw redirect(303, '/login')`. Ini mencegah kebocoran visual halaman sebelum naskah client-side termuat.

### Environment Variables
* Gunakan `$env/dynamic/public` atau `$env/static/public` untuk URL API publik atau konfigurasi klien.
* Gunakan `$env/dynamic/private` atau `$env/static/private` untuk API key internal server, token rahasia, dll. File dengan import private tidak akan bisa diimpor ke file sisi klien (seperti `+page.svelte` atau `+page.ts`) demi alasan keamanan (compiler Vite akan mendeteksi error build).

---

## 13. Final Architecture (Template Proyek)

Struktur akhir di bawah ini dirancang agar siap dipakai untuk proyek berskala besar (enterprise-ready):

```text
silogis/
├── src/
│   ├── lib/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── domain/
│   │   │   │   │   ├── entities/
│   │   │   │   │   │   └── User.ts
│   │   │   │   │   └── repositories/
│   │   │   │   │       └── IAuthRepository.ts
│   │   │   │   ├── application/
│   │   │   │   │   ├── use-cases/
│   │   │   │   │   │   └── LoginUseCase.ts
│   │   │   │   │   └── dto/
│   │   │   │   │       ├── LoginRequest.dto.ts
│   │   │   │   │       └── LoginResponse.dto.ts
│   │   │   │   ├── infrastructure/
│   │   │   │   │   ├── repositories/
│   │   │   │   │   │   └── ApiAuthRepository.ts
│   │   │   │   │   └── mappers/
│   │   │   │   │       └── UserMapper.ts
│   │   │   │   └── presentation/
│   │   │   │       ├── components/
│   │   │   │       │   └── LoginForm.svelte
│   │   │   │       └── stores/
│   │   │   │           └── auth.store.ts
│   │   │   │
│   │   │   └── dashboard/
│   │   │       ├── domain/
│   │   │       │   ├── entities/
│   │   │       │   │   └── DashboardStats.ts
│   │   │       │   └── repositories/
│   │   │       │       └── IDashboardRepository.ts
│   │   │       ├── application/
│   │   │       │   └── use-cases/
│   │   │       │       └── GetDashboardStatsUseCase.ts
│   │   │       ├── infrastructure/
│   │   │       │   └── repositories/
│   │   │       │       └── ApiDashboardRepository.ts
│   │   │       └── presentation/
│   │   │           └── components/
│   │   │
│   │   ├── shared/
│   │   │   ├── domain/
│   │   │   │   ├── Entity.ts
│   │   │   │   ├── ValueObject.ts
│   │   │   │   └── Result.ts
│   │   │   ├── infrastructure/
│   │   │   │   └── HttpClient.ts
│   │   │   ├── presentation/
│   │   │   │   └── components/
│   │   │   │       └── ui/
│   │   │   │           ├── Button.svelte
│   │   │   │           ├── Card.svelte
│   │   │   │           └── Input.svelte
│   │   │   ├── constants/
│   │   │   ├── utils/
│   │   │   ├── validation/
│   │   │   └── types/
│   │   │
│   │   └── infrastructure/
│   │       └── di/
│   │           └── container.ts
│   │
│   ├── routes/
│   │   ├── +layout.svelte
│   │   ├── +page.svelte
│   │   ├── global.css
│   │   ├── (auth)/
│   │   │   └── login/
│   │   │       └── +page.svelte
│   │   └── dashboard/
│   │       ├── +page.svelte
│   │       └── +page.ts
│   │
│   ├── app.html
│   └── app.d.ts
│
├── static/
│   └── favicon.png
├── eslint.config.js
├── package.json
├── prettier.config.js
├── tsconfig.json
└── vite.config.ts
```

Template ini siap dikembangkan, bersih dari over-engineering, membagi kode berdasarkan logika bisnis bisnis secara modular (*feature-first*), dan mudah dites menggunakan unit testing (seperti Vitest) karena semua logika bisnis dipisahkan secara murni dari framework.
