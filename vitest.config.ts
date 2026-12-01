import { defineConfig } from 'vitest/config';

// Dates in a note are the reader's own days; pin a zone well ahead of UTC so
// the tests see the difference.
export default defineConfig({ test: { env: { TZ: 'Asia/Tokyo' } } });
