# Box Archive — Frontend (Dashboard)
Next.js 14 (App Router) · TypeScript · Tailwind · Plus Jakarta Sans · Lucide.

    npm install
    cp .env.example .env
    npm run dev   # http://localhost:3000

- Tanpa login & landing: `/` langsung ke `/mahasiswa`. Ganti tampilan peran lewat sakelar di sidebar.
- Data masih tiruan di `src/lib/mock.ts`. Panggilan API ada di `src/lib/api.ts` (chatbot & kontrol IoT; otomatis fallback jika backend mati).
- Token desain (warna, radius 6/10/16) ada di `tailwind.config.ts`.
