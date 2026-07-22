// Runs on every `npm install` (see postinstall in package.json), i.e. on every
// deploy. A fresh git checkout only ever contains an empty public/uploads/
// (tracked via .gitkeep) — real uploaded files live outside the project
// folder so a redeploy (which replaces the code tree) never wipes them.
// Idempotent: safe to run on a machine where the symlink already exists.
require('dotenv/config');
const fs = require('fs');
const path = require('path');
const os = require('os');

const projectRoot = path.join(__dirname, '..');
const uploadsPath = path.join(projectRoot, 'public', 'uploads');
const storageDir = process.env.UPLOADS_STORAGE_DIR || path.join(os.homedir(), 'vareweb-uploads');

function realpathOrNull(p) {
  try {
    return fs.realpathSync(p);
  } catch {
    return null;
  }
}

fs.mkdirSync(storageDir, { recursive: true });

const stat = (() => {
  try {
    return fs.lstatSync(uploadsPath);
  } catch {
    return null;
  }
})();

if (stat && stat.isSymbolicLink()) {
  if (realpathOrNull(uploadsPath) !== realpathOrNull(storageDir)) {
    console.warn(`[uploads] public/uploads is a symlink pointing somewhere other than ${storageDir} — leaving it as-is.`);
  } else {
    console.log(`[uploads] public/uploads already -> ${storageDir}`);
  }
} else {
  if (stat && stat.isDirectory()) {
    // Fresh checkout (or first run on this machine): move any real files
    // found (leftover local uploads, or the tracked .gitkeep) into
    // persistent storage before replacing the directory with a symlink.
    for (const entry of fs.readdirSync(uploadsPath)) {
      if (entry === '.gitkeep') continue;
      const src = path.join(uploadsPath, entry);
      const dest = path.join(storageDir, entry);
      if (!fs.existsSync(dest)) fs.renameSync(src, dest);
    }
    fs.rmSync(uploadsPath, { recursive: true, force: true });
  }
  fs.symlinkSync(storageDir, uploadsPath, 'dir');
  console.log(`[uploads] public/uploads -> ${storageDir}`);
}
