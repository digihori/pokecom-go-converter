const http=require('http'),fs=require('fs'),{execFileSync}=require('child_process');
const adb=(...args)=>execFileSync('adb',['-d',...args]);
let mode='old',port;
const server=http.createServer((req,res)=>{
 const path=new URL(req.url,'http://127.0.0.1').pathname;
 res.setHeader('Cache-Control','no-store');
 if(path.startsWith('/log/')){
   const msg=path.slice(5);console.log(new Date().toISOString(),msg);res.end('ok');
   if(msg==='PASS'||msg.startsWith('FAIL'))setTimeout(finish,500);
   return;
 }
 if(path==='/cut'){
   res.setHeader('Connection','close');res.end('ok',()=>{server.close();server.closeAllConnections();console.log('down');setTimeout(()=>server.listen(port,'127.0.0.1',()=>console.log('up')),13000)});
   return;
 }
 if(['/current','/broken'].includes(path)){mode=path.slice(1);res.end('ok');return}
 if(path==='/ping')return res.end('ok');
 const file=path.endsWith('/')?path+'index.html':path;
 if(mode==='broken'&&file==='/app/save.js'){console.log('injected 404');return res.writeHead(404).end()}
 const target=file.startsWith('/driver/')?'.'+file:(mode==='old'?'old':'current')+'/build/local'+file.slice(4);
 if(!/^\/(app|driver)\/[a-z0-9._/-]+$/i.test(file)||file.includes('..')||!fs.existsSync(target))return res.writeHead(404).end();
 res.setHeader('Content-Type',({js:'text/javascript',mjs:'text/javascript',html:'text/html',css:'text/css',png:'image/png',svg:'image/svg+xml',webmanifest:'application/manifest+json',json:'application/json'})[file.split('.').at(-1)]);
 res.end(fs.readFileSync(target));
});
function finish(){adb('reverse','--remove','tcp:'+port);process.exit()}
server.listen(0,'127.0.0.1',()=>{
 port=server.address().port;
 adb('reverse','--no-rebind','tcp:'+port,'tcp:'+port);
 adb('shell','am','start','-a','android.intent.action.VIEW','-d','http://127.0.0.1:'+port+'/driver/','-p','com.android.chrome');
 setTimeout(finish,100000)
});
