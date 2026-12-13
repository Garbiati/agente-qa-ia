import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomUUID, randomBytes, scryptSync, timingSafeEqual} from 'node:crypto';
import {WebSocketServer, WebSocket} from 'ws';
const root=new URL('./',import.meta.url);
const users=new Map(), sessions=new Map(), invites=new Set(), history=[];
const passwordDigest=(value,salt)=>scryptSync(value,salt,32);
function user(name,password){const salt=randomBytes(16);users.set(name,{salt,digest:passwordDigest(password,salt)});}
user('mentor-demo','demo-mentor-2026');
function actor(req){return sessions.get(/(?:^|;\s*)qa_session=([a-f0-9-]+)/.exec(req.headers.cookie??'')?.[1]);}
function signed(res,name){const id=randomUUID();sessions.set(id,name);res.setHeader('Set-Cookie','qa_session='+id+'; Path=/; HttpOnly; SameSite=Strict');}
const json=(res,status,value)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(value));};
async function input(req){let s='';for await(const chunk of req){s+=chunk;if(s.length>8192)throw Error('invalid');}return JSON.parse(s);}
const server=createServer(async(req,res)=>{
 const origin=originOf();
 const name=actor(req);
 res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; connect-src 'self' "+origin.replace('http:','ws:'));
 res.setHeader('Referrer-Policy','no-referrer');
 try{
  if(req.method==='GET'){
   if(req.url==='/'||req.url==='/client.js'){const home=req.url==='/';return res.writeHead(200,{'Content-Type':home?'text/html; charset=utf-8':'text/javascript; charset=utf-8'}).end(await readFile(new URL(home?'index.html':'client.js',root)));}
   if(req.url==='/api/session')return json(res,200,{name:name??null,people:[...users.keys()].filter(x=>x!==name)});
   if(req.url==='/api/history'&&name)return json(res,200,history.filter(x=>x.from===name||x.to===name));
   return json(res,404,{error:'Não encontrado'});
  }
  if(req.method!=='POST'||req.headers.origin!==origin)return json(res,403,{error:'Não permitido'});
  const data=await input(req);
  if(req.url==='/api/login'){
   const u=users.get(data.name);
   if(!u||typeof data.password!=='string'||data.password.length>128||!timingSafeEqual(u.digest,passwordDigest(data.password,u.salt)))return json(res,401,{error:'Usuário ou senha inválidos'});
   signed(res,data.name);return json(res,200,{ok:true});
  }
  if(req.url==='/api/invite'){
   if(name!=='mentor-demo')return json(res,403,{error:'Não permitido'});
   const code=randomBytes(24).toString('hex');invites.add(code);return json(res,201,{url:origin+'/#convite='+code});
  }
  if(req.url==='/api/signup'){
   if(data.password!==data.confirm)return json(res,400,{error:'As senhas não coincidem'});
   if(typeof data.password!=='string'||data.password.length<6||data.password.length>128||typeof data.name!=='string'||!/^[a-z][a-z0-9-]{2,31}$/.test(data.name))return json(res,400,{error:'Dados inválidos'});
   if(!invites.has(data.code))return json(res,400,{error:'Convite indisponível'});
   if(users.has(data.name))return json(res,409,{error:'Nome já usado'});
   user(data.name,data.password);invites.delete(data.code);signed(res,data.name);
   return json(res,201,{ok:true});
  }
  if(req.url==='/api/logout'){
   const id=/(?:^|;\s*)qa_session=([a-f0-9-]+)/.exec(req.headers.cookie??'')?.[1];
   sessions.delete(id);for(const peer of sockets.clients)if(peer.sid===id)peer.close();
   res.setHeader('Set-Cookie','qa_session=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict');
   return json(res,200,{ok:true});
  }
  return json(res,404,{error:'Não encontrado'});
 }catch{return json(res,400,{error:'Não foi possível concluir'});}
});
const sockets=new WebSocketServer({noServer:true,maxPayload:4096});
const originOf=()=> 'http://127.0.0.1:'+server.address().port;
server.on('upgrade',(req,socket,head)=>{
 const name=actor(req);
 if(req.url!=='/chat'||req.headers.origin!==originOf()||!name){socket.destroy();return;}
 sockets.handleUpgrade(req,socket,head,peer=>{
  peer.name=name;peer.sid=/(?:^|;\s*)qa_session=([a-f0-9-]+)/.exec(req.headers.cookie??'')?.[1];
  peer.on('error',()=>{});
  peer.on('message',raw=>{
   try{
    const {to,text}=JSON.parse(raw.toString());
    if(sessions.get(peer.sid)!==name||to===name||!users.has(to)||typeof text!=='string'||!text.trim()||text.length>500)return;
    const item={id:randomUUID(),from:name,to,text};
    history.push(item);for(const p of sockets.clients)if(p.readyState===WebSocket.OPEN&&(p.name===name||p.name===to))p.send(JSON.stringify(item));
   }catch{}
  });
 });
});
server.listen(Number(process.env.QA_PORT??4317),'127.0.0.1',()=>console.log(originOf()));
