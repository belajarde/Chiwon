# Chiwon

## Cara Menjalankan Project

1. **Install dependencies**
   
   Pastikan sudah menginstall [Node.js](https://nodejs.org/) dan [pnpm](https://pnpm.io/).
   
   Jalankan perintah berikut di terminal:
   
   ```powershell
   pnpm install
   ```

2. **Menjalankan mode development**
   
   ```powershell
   pnpm dev
   ```
   Project akan berjalan di `http://localhost:3000`.

3. **Build untuk production**
   
   ```powershell
   pnpm build
   pnpm start
   ```
   
   Setelah build, jalankan server production dengan `pnpm start`.

## Struktur Folder
- `app/` : Halaman utama dan layout Next.js
- `components/` : Komponen UI
- `hooks/` : Custom hooks
- `lib/` : Utility
- `public/` : File statis
- `styles/` : File CSS

## Teknologi
- Next.js
- React
- Tailwind CSS
- Radix UI
- pnpm