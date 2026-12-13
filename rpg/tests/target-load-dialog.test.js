import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../visual-walk.html',import.meta.url),'utf8');
test('load help keeps a focusable close outside the independently scrolling short-window region',()=>{
 const dialog=html.match(/<dialog id="town-load-dialog"[\s\S]*?<\/dialog>/)?.[0];
 assert.match(dialog,/<div class="town-load-content" role="region" aria-label="載入與快取資訊">[\s\S]*?id="town-load-result"[\s\S]*?<\/div>\s*<form method="dialog"><button type="submit" autofocus>關閉/);
 assert.match(html,/@media\(max-width:480px\),\(max-height:500px\)\{\s*#town-load-dialog\[open\][^\n]*overflow:hidden[^\n]*\n \.town-load-content[^\n]*overflow:auto[^\n]*\n #town-load-dialog form\{flex:none/);
 assert.match(html,/dialog.open&&content.scrollHeight>content.clientHeight\+1&&getComputedStyle\(content\).overflowY==='auto'/);
});
