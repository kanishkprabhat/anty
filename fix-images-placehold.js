const fs = require('fs');
const path = require('path');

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
  
  // Replace unsplash with placehold.co
  const regex = /https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+(\?q=\d+&w=\d+&auto=format&fit=crop)?/g;
  
  content = content.replace(regex, (match) => {
    changed = true;
    return "https://placehold.co/800x1000/E5E0D8/2C241B/png?text=Lumi%C3%A8re+Candle"; // use /png to avoid SVG issues with next/image
  });
  
  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});
