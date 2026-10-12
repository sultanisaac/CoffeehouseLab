const fs = require('fs');
const path = require('path');

function replaceSymbols(content) {
  let newContent = content;
  newContent = newContent.replace(/ — /g, ' ');
  newContent = newContent.replace(/—/g, ' ');
  newContent = newContent.replace(/(\d+)\s*–\s*(\d+)/g, '$1 sampai $2');
  newContent = newContent.replace(/ – /g, ' sampai ');
  newContent = newContent.replace(/ - /g, ' ');
  newContent = newContent.replace(/\|\|\s*\"–\"/g, '|| \" \"');
  return newContent;
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const newContent = replaceSymbols(content);
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log('Updated', fullPath);
      }
    }
  });
}

walkDir('./src');
console.log('Done!');
