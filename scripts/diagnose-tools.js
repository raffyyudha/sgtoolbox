const fs = require('fs');
const path = require('path');

function getFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const name = path.join(dir, file);
        if (fs.statSync(name).isDirectory()) {
            getFiles(name, fileList);
        } else if (file === 'tools.ts') {
            fileList.push(name);
        }
    });
    return fileList;
}

const allToolsFiles = getFiles(path.join(__dirname, '..', 'lib'));
console.log('Found tools.ts files:', allToolsFiles.length);

let totalItems = 0;
allToolsFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    // Count occurences of id: " or "id": "
    const matches = content.match(/(id:| "id":) "/g);
    if (matches) {
        console.log(`- ${file}: ${matches.length} items`);
        totalItems += matches.length;
    }
});

console.log('Total Items Found:', totalItems);
