'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawn}=require('node:child_process');
const routes={'/api/simon-gallery':require('./api/simon-gallery'),'/api/simon-image':require('./api/simon-image'),'/api/image-generate':require('./api/image-generate')};
const publicFiles={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/studio-plus.js':'studio-plus.js','/creation-tools.js':'creation-tools.js','/lib/raster-pdf.js':path.join('lib','raster-pdf.js'),'/lib/local-image-prompt.js':path.join('lib','local-image-prompt.js'),'/style.css':'style.css','/gallery-snapshot.js':'gallery-snapshot.js','/assets/simons-dansmedia-logo.png':path.join('assets','simons-dansmedia-logo.png')};
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.png':'image/png'};
const server=http.createServer(async(req,res)=>{const pathname=new URL(req.url,'http://localhost').pathname;try{if(routes[pathname])return await routes[pathname](req,res);const file=publicFiles[pathname];if(!file){res.statusCode=404;return res.end('Not found')}res.setHeader('Content-Type',mime[path.extname(file)]);res.setHeader('Cache-Control','no-store');fs.createReadStream(path.join(__dirname,file)).pipe(res)}catch{res.statusCode=500;res.end('Server error')}});
const dataRoot=process.env.LOCALAPPDATA||path.join(os.homedir(),'AppData','Local');
const localAiRoot=path.join(dataRoot,'SDM-PromoStudio','image-ai');
const localAiPython=path.join(localAiRoot,'venv','Scripts','python.exe');
let localAiProcess=null;
if(fs.existsSync(localAiPython)){
 localAiProcess=spawn(localAiPython,[path.join(__dirname,'local-image-ai.py')],{
  cwd:__dirname,
  env:{...process.env,SDM_AI_MODEL_DIR:path.join(localAiRoot,'models','sdxl-base-1.0')},
  windowsHide:true,
  stdio:'inherit'
 });
 localAiProcess.on('error',error=>console.error('Could not start local image AI:',error.message));
 localAiProcess.on('exit',(code)=>{if(code!==0&&code!==null)console.error('Local image AI stopped with exit code',code)});
}
function stopLocalAi(){if(localAiProcess&&!localAiProcess.killed)localAiProcess.kill()}
function shutdown(){stopLocalAi();server.close(()=>process.exit(0))}
process.on('SIGINT',shutdown);
process.on('SIGTERM',shutdown);
const port=Number(process.env.PORT)||3000;server.listen(port,'127.0.0.1',()=>console.log('SDM PromoStudio: http://localhost:'+port));
