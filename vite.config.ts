import path from 'node:path'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig } from 'vite'
import tsConfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [
    react(),
    tsConfigPaths(),
    visualizer({
      filename: 'stats.html',
      gzipSize: true,
      brotliSize: true,
      template: 'flamegraph'
    })
  ],
  build: {
    lib: {
      name: 'secret-lib',
      entry: {
        index: path.resolve(__dirname, 'lib/index.ts'),
        'hooks/index': path.resolve(__dirname, 'lib/hooks/index.ts'),
        'components/tooltip/index': path.resolve(
          __dirname,
          'lib/components/tooltip/index.ts'
        ),
        'components/autocomplete/index': path.resolve(
          __dirname,
          'lib/components/autocomplete/index.ts'
        )
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryName) =>
        `${entryName}.${format === 'es' ? 'js' : 'cjs'}`
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'tailwindcss',
        'clsx',
        'tailwind-merge',
        'virtua'
      ],
      output: [
        { format: 'es', chunkFileNames: 'chunks/[name]-[hash].js' },
        { format: 'cjs', chunkFileNames: 'chunks/[name]-[hash].cjs' }
      ]
    },
    sourcemap: true,
    outDir: 'dist',
    target: 'esnext',
    minify: true
  }
})
