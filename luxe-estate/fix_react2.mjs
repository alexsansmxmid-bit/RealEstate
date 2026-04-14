import fs from 'fs';
import path from 'path';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            results.push(file);
        }
    });
    return results;
}

const files = walk('C:/LuxurEstate/luxe-estate/src/app').filter(f => f.endsWith('.tsx'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Fix string-to-number props
    content = content.replace(/\brows="(\d+)"/g, 'rows={$1}');
    content = content.replace(/\btabIndex="(\d+)"/g, 'tabIndex={$1}');
    
    fs.writeFileSync(file, content);
});
console.log('Fixed number attributes');
