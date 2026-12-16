import { defineConfig } from 'vite'

export default defineConfig({
  // KEEP: Vite fell back to 5174 while localhost served another app on IPv6.
  // The browser test checks the site title at both addresses in the test plan.
  server: { port: 5328, strictPort: true }
})
