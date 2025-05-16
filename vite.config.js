import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'

import path from 'path';

const hasCertFiles =
  fs.existsSync('./cert/localhost.key') &&
  fs.existsSync('./cert/localhost.crt')

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  /*server: {
    https: {
      key: fs.readFileSync('./cert/localhost.key'),
      cert: fs.readFileSync('./cert/localhost.crt')
    },
    port: 5173
  }*/
 
    server: hasCertFiles
    ? {
      https: {
        key: fs.readFileSync(path.resolve(__dirname, 'cert/localhost.key')),
        cert: fs.readFileSync(path.resolve(__dirname, 'cert/localhost.crt')),
      },
      port: 5173
    } : {https: false}
})
