import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the build run under any sub-path (e.g. /playground/) and inside an iframe.
export default defineConfig({ base: './', plugins: [react()] })
