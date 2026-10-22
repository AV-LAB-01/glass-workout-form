const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const out=path.join(root,'dist');fs.mkdirSync(out,{recursive:true});
// Explicit assets keep private files and unrelated folders out of the build.
for(const name of ['index.html','sound-cues.js','sw.js','manifest.json','icon-192.png','icon-512.png','og-image.png','privacy-policy.html','terms.html'])fs.copyFileSync(path.join(root,name),path.join(out,name));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const demo=html.replace(/<script\b[^>]*src=["']https?:[^>]*><\/script>/g,'').replace(/<script>window.dataLayer[\s\S]*?<\/script>/,'').replace('<script src="sound-cues.js">','<script>window.WORKOUT_DEMO=true;</script>\n<script src="sound-cues.js">');
fs.writeFileSync(path.join(out,'demo.html'),demo);
console.log('Built dist/index.html and dist/demo.html');
