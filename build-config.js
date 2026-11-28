// Vercel build step: copies the app into dist/ and writes dist/config.js from environment
// variables, so the Supabase URL/key never live in git.
// Set in Vercel → Project → Settings → Environment Variables:
//   SUPABASE_URL              e.g. https://<project-ref>.supabase.co
//   SUPABASE_PUBLISHABLE_KEY  the sb_publishable_... key (NEVER a secret/service_role key)
const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of ['manifest.webmanifest', 'sw.js']) fs.copyFileSync(path.join(__dirname, f), path.join(out, f));
fs.cpSync(path.join(__dirname, 'icons'), path.join(out, 'icons'), { recursive: true });

// Version stamp: open copies of the app compare themselves with version.json and reload when outdated.
const build = (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 12) || String(Date.now());
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
if (!html.includes("'__BUILD_ID__'")) { console.error('✖ index.html is missing the __BUILD_ID__ placeholder'); process.exit(1); }
fs.writeFileSync(path.join(out, 'index.html'), html.replace("'__BUILD_ID__'", JSON.stringify(build)));
fs.writeFileSync(path.join(out, 'version.json'), JSON.stringify({ build }) + '\n');
console.log('✔ build ' + build);

const url = (process.env.SUPABASE_URL || '').trim();
const key = (process.env.SUPABASE_PUBLISHABLE_KEY || '').trim();

if (!url || !key) {
  console.warn('⚠ SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY not set — building without cloud sync.');
  process.exit(0);
}

// Safety: refuse anything that bypasses row-level security.
const isServiceJwt = (() => {
  try { return JSON.parse(Buffer.from(key.split('.')[1], 'base64').toString()).role === 'service_role'; }
  catch { return false; }
})();
if (key.startsWith('sb_secret_') || isServiceJwt) {
  console.error('✖ SUPABASE_PUBLISHABLE_KEY is a SECRET key. Use the publishable key — secret keys must never reach a browser.');
  process.exit(1);
}
if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url)) {
  console.error('✖ SUPABASE_URL should look like https://<project-ref>.supabase.co');
  process.exit(1);
}

fs.writeFileSync(path.join(out, 'config.js'),
  `window.TIMEBOARD_CONFIG = ${JSON.stringify({ supabaseUrl: url.replace(/\/$/, ''), supabaseKey: key })};\n`);
console.log('✔ dist/ built with cloud sync config');
