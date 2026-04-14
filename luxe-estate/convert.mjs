import fs from 'fs';
import path from 'path';

const SRC_DIR = 'C:/LuxurEstate/prd/resource';
const DEST_DIR = 'C:/LuxurEstate/luxe-estate/src/app';

const mappings = [
  { folder: 'home_discover_screen', file: 'page.tsx' },
  { folder: 'social_login_and_registration', file: '(auth)/login/page.tsx' },
  { folder: 'search_filters_screen', file: 'search/page.tsx' },
  { folder: 'property_details_screen', file: 'property/[id]/page.tsx' },
  { folder: 'schedule_visit_screen', file: 'property/[id]/schedule/page.tsx' },
  { folder: 'favorites_list_screen', file: 'favorites/page.tsx' },
  { folder: 'user_profile_screen', file: 'profile/page.tsx' },
  { folder: 'property_management_dashboard', file: 'admin/dashboard/page.tsx' },
  { folder: 'add_edit_property_form', file: 'admin/property/add/page.tsx' },
  { folder: 'admin_user_directory_cards', file: 'admin/users/page.tsx' },
];

function processHTMLToJSX(html) {
  // Extract content between <main>...</main> or whatever is the main wrapper!
  // Note: some screens might not use <main>, extract body inside
  let mainContent = html;
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (mainMatch) {
    // Keep the main tag itself too
    mainContent = html.match(/<main[^>]*>[\s\S]*?<\/main>/)[0];
  } else {
    // try to extract body content ignoring nav and footer
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/);
    let body = bodyMatch ? bodyMatch[1] : html;
    body = body.replace(/<nav[\s\S]*?<\/nav>/, '');
    body = body.replace(/<footer[\s\S]*?<\/footer>/, '');
    mainContent = `<div className="flex-1">${body}</div>`;
  }

  // Basic HTML to JSX replacements
  // 1. class -> className
  let jsx = mainContent.replace(/\bclass="/g, 'className="');
  // 2. for -> htmlFor
  jsx = jsx.replace(/\bfor="/g, 'htmlFor="');
  // 3. inline styles to objects (very dumb regex, hope there's few)
  // Actually no inline styles are used in the given mockups, except maybe style="color:red", we'll ignore for now.
  
  // self close br, hr, img, input if they lack /
  jsx = jsx.replace(/<(input|img|br|hr)([^>]*?)(?<!\/)>/g, '<$1$2/>');
  
  // Clean up exact specific issues
  jsx = jsx.replace(/<!--[\s\S]*?-->/g, ''); // Comments
  jsx = jsx.replace(/xmlns:xlink=/g, 'xmlnsXlink=');
  jsx = jsx.replace(/stroke-width=/g, 'strokeWidth=');
  jsx = jsx.replace(/stroke-linecap=/g, 'strokeLinecap=');
  jsx = jsx.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
  jsx = jsx.replace(/fill-rule=/g, 'fillRule=');
  jsx = jsx.replace(/clip-rule=/g, 'clipRule=');
  jsx = jsx.replace(/tabindex=/g, 'tabIndex=');
  jsx = jsx.replace(/colspan=/g, 'colSpan=');
  jsx = jsx.replace(/rowspan=/g, 'rowSpan=');

  // Fix SVG viewBox 
  jsx = jsx.replace(/viewbox=/gi, 'viewBox=');

  return jsx;
}

mappings.forEach(m => {
  const htmlPath = path.join(SRC_DIR, m.folder, 'code.html');
  const destPath = path.join(DEST_DIR, m.file);
  
  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    const jsxContent = processHTMLToJSX(html);
    
    // Create folders
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    
    // Component generation
    const componentName = m.folder
      .split('_')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join('');
      
    // Include shared layout components for Navbar/Footer if needed, 
    // but Next.js usually puts them in layout.tsx.
    // For now we'll just put the bare component since Navbar/Footer handled globally.
    const fileContent = `
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function ${componentName}() {
  return (
    <>
      <Navbar />
      ${jsxContent}
      <Footer />
    </>
  );
}
`;
    fs.writeFileSync(destPath, fileContent);
    console.log(`Created ${m.file}`);
  } else {
    console.warn(`File not found: ${htmlPath}`);
  }
});
