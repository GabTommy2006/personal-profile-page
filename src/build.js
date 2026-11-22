const fs = require('node:fs');
const path = require('node:path');
const ejs = require('ejs');
const profile = require('./data/profile');

const rootDir = path.join(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(__dirname, 'views', 'index.ejs');

async function build() {
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  fs.cpSync(publicDir, distDir, {
    recursive: true,
    filter: src => path.basename(src) !== '.gitkeep'
  });

  const html = await ejs.renderFile(templatePath, { profile });
  fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
  console.log('Build hoàn tất tại thư mục dist/ (' + html.length + ' bytes)');
}

build().catch(err => {
  console.error('Lỗi khi build:', err);
  process.exit(1);
});
