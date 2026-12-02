import fs from 'node:fs';
import path from 'node:path';
const directory=new URL('../content/consulting-offers/pages/',import.meta.url);
const pages=fs.readdirSync(directory).filter(name=>name.endsWith('.json')).sort().map(name=>JSON.parse(fs.readFileSync(new URL(name,directory),'utf8')));
if(pages.length!==94||new Set(pages.map(page=>page.canonicalPath)).size!==94)throw new Error('Unexpected public service route manifest.');
for(const page of pages){
  if(page.relatedSlugs.includes(page.slug)||new Set(page.relatedSlugs).size!==page.relatedSlugs.length)throw new Error('Self-link or repeated related service: '+page.id);
  if(page.relatedSlugs.some(slug=>slug!=='resource-optimisation'&&!pages.some(other=>other.slug===slug)))throw new Error('Unknown related service: '+page.id);
}
const destination=path.resolve(process.argv[2]||'offer-browser-manifest.json');
fs.mkdirSync(path.dirname(destination),{recursive:true});
fs.writeFileSync(destination,JSON.stringify(pages.map(page=>({id:page.id,canonicalPath:page.canonicalPath,h1:page.h1,title:page.title,description:page.description,contactEmail:page.id==='t07'?'david.mason@publicservicetransformation.org':['t08','t09'].includes(page.id)?'operations@redquadrant.com':'benjamin.taylor@redquadrant.com'})),null,2)+String.fromCharCode(10));
console.log('Public service browser manifest written.');
