const fs = require('fs');
const path = require('path');

const goodIds = [
  '1603513492128-ba7bc9b3e143',
  '1572726729207-a78d6feb18d7',
  '1505691938895-1758d7feb511',
  '1507525428034-b723cf961d3e'
];

let goodIndex = 0;

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  // Find all unsplash photo IDs
  const regex = /https:\/\/images\.unsplash\.com\/photo-([a-zA-Z0-9\-]+)/g;
  
  content = content.replace(regex, (match, p1) => {
    if (!goodIds.includes(p1)) {
      changed = true;
      const replacement = `https://images.unsplash.com/photo-${goodIds[goodIndex % goodIds.length]}`;
      goodIndex++;
      return replacement;
    }
    return match;
  });
  
  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});
