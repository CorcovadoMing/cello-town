// Keep the Next pickup view's faded ink, tears, and colors in sync with
// the existing published 3D manuscript. The Next-only movement and layout
// are independently authored in target-room-manuscript.js.
import fs from 'node:fs';
const root=new URL('../../',import.meta.url);
const read=path=>fs.readFileSync(new URL(path,root),'utf8');
const html=read('./3D/index.html');
const paper=html.indexOf('<div id="manuscript-paper">');
const start=html.indexOf('<svg',paper);
const end=html.indexOf('</svg>',start)+6;
if(paper<0||start<0||end<start)throw Error('Missing established manuscript art');
const css=read('./3D/style.css').split('\n').filter(s=>s.startsWith('#manuscript-paper')).join('\n')
 .replaceAll('#manuscript-paper','.town-manuscript-paper');
const source='// The established 3D score artwork, reused without redrawing the faded ink.\nexport const manuscriptSvg = '
 +JSON.stringify(html.slice(start,end))+';\nexport const manuscriptCss = '+JSON.stringify(css)+';\n';
const dest=new URL('./rpg/target-room-manuscript-art.js',root);
if(process.argv.includes('--check')){
 if(fs.readFileSync(dest,'utf8')!==source)throw Error('The manuscript art differs from the original source');
}else fs.writeFileSync(dest,source);
