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
    
    // Fix boolean attributes that HTML sets to ""
    content = content.replace(/\bchecked(="")?/g, 'defaultChecked');
    content = content.replace(/\breadonly(="")?/g, 'readOnly');
    content = content.replace(/\bmultiple(="")?/g, 'multiple');
    content = content.replace(/\bdisabled(="")?/g, 'disabled');
    content = content.replace(/\brequired(="")?/g, 'required');
    content = content.replace(/\bautofocus(="")?/g, 'autoFocus');
    content = content.replace(/\bautocomplete(=\".*?\")?/g, 'autoComplete$1');
    content = content.replace(/\bmaxlength(=\".*?\")?/g, 'maxLength$1');
    content = content.replace(/\bminlength(=\".*?\")?/g, 'minLength$1');
    
    fs.writeFileSync(file, content);
});
console.log('Fixed boolean attributes in ' + files.length + ' files');
