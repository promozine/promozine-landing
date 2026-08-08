/**
 * Build-time credential injection for the static landing page.
 * Replaces YOUR_SUPABASE_URL / YOUR_SUPABASE_ANON_KEY in index.html
 * using SUPABASE_URL and SUPABASE_ANON_KEY from the environment.
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const src = path.join(root, 'index.html');
const outDir = path.join(root, 'dist');
const out = path.join(outDir, 'index.html');

const url = process.env.SUPABASE_URL;
const anon = process.env.SUPABASE_ANON_KEY;

if (!url || !anon) {
  console.error(
    'Missing SUPABASE_URL or SUPABASE_ANON_KEY. Set them as environment variables before building.'
  );
  process.exit(1);
}

let html = fs.readFileSync(src, 'utf8');

if (!html.includes('YOUR_SUPABASE_URL') || !html.includes('YOUR_SUPABASE_ANON_KEY')) {
  console.error(
    'index.html is missing expected placeholders YOUR_SUPABASE_URL / YOUR_SUPABASE_ANON_KEY'
  );
  process.exit(1);
}

html = html
  .split('YOUR_SUPABASE_URL')
  .join(url)
  .split('YOUR_SUPABASE_ANON_KEY')
  .join(anon);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(out, html, 'utf8');
console.log('Wrote', out);
