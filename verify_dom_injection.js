// Checks that public HTML no longer contains the prospect list or internal CRM views.
const fs = require('fs');
const path = require('path');
const files = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else if (/\.(html|js|py|sh|yml)$/.test(name)) files.push(p);
  }
}
walk('.');
let failed = false;
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  if (text.includes('COMMANDER' + '_LEADS') || text.includes('commander-' + 'console-view')) {
    console.error('FAIL lead data or internal CRM markup in ' + f);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log('PASS no prospect list or internal CRM markup in public files');
