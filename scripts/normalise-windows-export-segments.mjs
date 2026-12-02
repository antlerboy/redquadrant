import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// Next 16 Windows static exports can retain backslash segment paths as folders.
// Add the flat aliases requested by its browser runtime. Preserve every original.
// Upstream: https://github.com/vercel/next.js/issues/85374
const root = path.resolve(process.argv[2] || 'out');
if (!fs.existsSync(path.join(root, 'index.html'))) throw new Error('Expected a static export containing index.html.');
const planned = [];
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
function collect(directory, parent, prefix) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    const name = prefix + '.' + entry.name;
    if (entry.isDirectory()) collect(source, parent, name);
    else if (entry.isFile() && entry.name.endsWith('.txt')) planned.push({ source, target: path.join(parent, name) });
  }
}
function scan(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const location = path.join(directory, entry.name);
    if (entry.name.startsWith('__next.')) collect(location, directory, entry.name);
    else scan(location);
  }
}
scan(root);
// Check every destination before writing any aliases. Never overwrite different data.
for (const { source, target } of planned) {
  if (fs.existsSync(target) && hash(source) !== hash(target)) throw new Error('Conflicting export alias: ' + path.relative(root, target));
}
let added = 0;
for (const { source, target } of planned) {
  if (!fs.existsSync(target)) { fs.copyFileSync(source, target, fs.constants.COPYFILE_EXCL); added++; }
  if (hash(source) !== hash(target)) throw new Error('Export alias read-back failed: ' + target);
}
console.log(JSON.stringify({ root, nestedSegmentFiles: planned.length, aliasesAdded: added, preservedOriginals: true }));
