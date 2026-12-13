import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { copyFileSync } from 'node:fs';
export default defineConfig({base:'./',plugins:[react(),tailwindcss(),{name:'static-page-aliases',closeBundle(){for(const page of ['game','media','about','contact','news'])copyFileSync('dist/index.html',`dist/${page}.html`)}}]});
