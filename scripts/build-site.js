'use strict';

const fs=require('node:fs');
const path=require('node:path');

const root=path.resolve(__dirname,'..');
const output=path.join(root,'public');
fs.rmSync(output,{recursive:true,force:true});
fs.mkdirSync(output,{recursive:true});

for(const file of [
 'index.html',
 'app.js',
 'studio-plus.js',
 'creation-tools.js',
 'gallery-snapshot.js',
 'style.css'
]){
 fs.copyFileSync(path.join(root,file),path.join(output,file));
}

for(const directory of ['lib','assets']){
 fs.cpSync(path.join(root,directory),path.join(output,directory),{recursive:true});
}
