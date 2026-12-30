const fs = require('fs');

fs.rmSync('dist', { recursive: true, force: true });

fs.mkdirSync('dist', { recursive: true });

for (const item of ['src', 'public', 'package.json', 'package-lock.json']) {
  fs.cpSync(item, `dist/${item}`, { recursive: true });
}

console.log('Build completed: files copied to dist/');