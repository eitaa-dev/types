// Emits a zero-runtime-cost entry so `import '@eitaa/webapp-types'` resolves in bundlers.
import { writeFileSync } from 'node:fs';
writeFileSync(new URL('../dist/index.js', import.meta.url), 'export {};\n');
