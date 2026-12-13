import { spawn } from 'node:child_process';
import {setTimeout as pause} from 'node:timers/promises';
import { existsSync } from 'node:fs';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const args=new Set(process.argv.slice(2));
const allowed=new Set(['--fast','--visible','--headless']);
if([...args].some(x=>!allowed.has(x))||(args.has('--visible')&&args.has('--headless'))){
 console.error('Uso: npm test -- [--fast] [--visible ou --headless]');
 process.exit(2);
}
const fast=args.has('--fast');
const visible=args.has('--visible')||(!fast&&!args.has('--headless'));
const mode=fast?'fast':'normal';
const wait=ms=>fast?Promise.resolve():pause(ms);
console.log('Modo '+(fast?'Fast':'Normal')+' · navegador '+(visible?'visível':'em segundo plano'));
const output=new URL('./exemplos/relatorio-demo/',import.meta.url);
await mkdir(output,{recursive:true});
const allIds=['QA01','QA02','QA03','QA04','QA05','QA06','QA07'];
await Promise.all(allIds.map(id=>rm(new URL(id+'.png',output),{force:true})));
const report={modo:mode,navegadorVisivel:visible,inicio:new Date().toISOString(),escopo:'Demo sintético em loopback; pré-validação, não substitui o aceite humano.',casos:[]};
const server=spawn(process.execPath,[fileURLToPath(new URL('./projeto-demo/server.mjs',import.meta.url))],{env:{...process.env,QA_PORT:'0'},stdio:['ignore','pipe','ignore']});
let browser;
try{
const origin=await new Promise((resolve,reject)=>{
 const timer=setTimeout(()=>reject(Error('Demo não iniciou')),7000);
 server.once('error',()=>{clearTimeout(timer);reject(Error('Demo indisponível'));});
 server.once('exit',()=>{clearTimeout(timer);reject(Error('Demo interrompido'));});
 server.stdout.once('data',s=>{clearTimeout(timer);const url=s.toString().trim();if(!/^http:\/\/127\.0\.0\.1:\d+$/.test(url))reject(Error('Origem não autorizada'));else resolve(url);});
});
report.ambiente=origin;
const paths=[process.env.CHROMIUM_BIN,chromium.executablePath(),'/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
const executablePath=paths.find(p=>existsSync(p));
if(!executablePath)throw Error('Chromium não encontrado. Veja os pré-requisitos no README.');
browser=await chromium.launch({executablePath,headless:!visible,slowMo:fast?0:360});
report.navegador='Chromium '+browser.version();
const context=async()=>{
 const c=await browser.newContext({viewport:{width:1000,height:680},serviceWorkers:'block'});
 await c.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
 await c.routeWebSocket('**/*',route=>{if(new URL(route.url()).host===new URL(origin).host)route.connectToServer();else route.close();});
 const p=await c.newPage();p.setDefaultTimeout(6000);return p;
};
const [owner,guest,alt]=await Promise.all([context(),context(),context()]);
const foreground=async p=>{if(visible&&!fast)await p.bringToFront();};
const nav=async p=>{await foreground(p);await p.goto(origin);};
const heading=(p,s)=>p.getByRole('heading',{name:s,exact:true}).waitFor();
const status=(p,s)=>p.getByText(s,{exact:true}).waitFor();
const submit=(p,s)=>p.getByRole('button',{name:s,exact:true}).click();
async function login(p,name,secret){
 await foreground(p);
 await p.getByLabel('Usuário',{exact:true}).fill(name);await p.getByLabel('Senha',{exact:true}).fill(secret);await submit(p,'Entrar');
}
async function signup(p,name,secret,confirm){
 await foreground(p);
 await p.getByLabel('Usuário',{exact:true}).fill(name);await p.getByLabel('Senha',{exact:true}).fill(secret);
 await p.getByLabel('Confirmar senha',{exact:true}).fill(confirm);await submit(p,'Criar conta');
}
async function check(id,titulo,page,fn){
 const item={id,titulo,esperado:titulo,inicio:new Date().toISOString()};
 report.casos.push(item);
 if(!fast)console.log(id+' · '+titulo);
 try{await foreground(page);await fn();item.status='Passou';item.observado='Condições do critério observadas no navegador.';}
 catch{item.status='Falhou';item.observado='O navegador não confirmou todas as condições do critério.';item.nota='Confira a etapa e a evidência; detalhes brutos não são incluídos.';}
 try{
  const u=new URL(page.url());
  if(u.origin!==origin||u.hash||u.search)throw Error('Página não permitida para captura');
  const name=id+'.png';
  const png=await page.screenshot({path:fileURLToPath(new URL(name,output)),mask:[page.locator('input[type=password]')],timeout:5000});
  item.evidencia=name;item.sha256=createHash('sha256').update(png).digest('hex');item.url=u.origin+u.pathname;
 }catch{item.evidencia=null;item.nota='Captura indisponível ou não autorizada.';if(item.status==='Passou')item.status='Bloqueado';}
 item.fim=new Date().toISOString();console.log(id,item.status);
 await wait(1700);
 if(item.status!=='Passou')throw Error('Fluxo interrompido; veja o relatório.');
}
const signupSecret='demo-convidado-2026';
let url;
await check('QA01','Visitante não entra com senha errada',owner,async()=>{await nav(owner);await login(owner,'mentor-demo','senha-incorreta-demo');await status(owner,'Usuário ou senha inválidos');await heading(owner,'Entrar');});
await check('QA02','Emissor entra e gera convite real',owner,async()=>{await login(owner,'mentor-demo','demo-mentor-2026');await heading(owner,'Olá, mentor-demo');await submit(owner,'Gerar convite');await status(owner,'Convite gerado');url=await owner.getByLabel('Link de convite').inputValue();assert.equal(new URL(url).origin,origin);});
await check('QA03','Senhas divergentes não criam conta nem consomem convite',guest,async()=>{await guest.goto(url);await heading(guest,'Criar conta');await signup(guest,'convidado-demo',signupSecret,'outra-senha-demo');await status(guest,'As senhas não coincidem');await heading(guest,'Criar conta');});
await check('QA04','Convite válido cria conta e abre sessão',guest,async()=>{await signup(guest,'convidado-demo',signupSecret,signupSecret);await heading(guest,'Olá, convidado-demo');await status(guest,'Conectado');});
await check('QA05','Mesmo convite não cria outra conta',alt,async()=>{await alt.goto(url);await signup(alt,'segundo-demo',signupSecret,signupSecret);await status(alt,'Convite indisponível');await heading(alt,'Criar conta');});
await check('QA06','Duas sessões trocam mensagens pelo WebSocket',guest,async()=>{await foreground(owner);await submit(owner,'Atualizar pessoas');await owner.locator('#people').selectOption('convidado-demo');await guest.locator('#people').selectOption('mentor-demo');await owner.getByLabel('Mensagem',{exact:true}).fill('Olá da primeira sessão.');await submit(owner,'Enviar');await foreground(guest);await status(guest,'mentor-demo: Olá da primeira sessão.');await guest.getByLabel('Mensagem',{exact:true}).fill('Olá da segunda sessão.');await submit(guest,'Enviar');await status(owner,'convidado-demo: Olá da segunda sessão.');await status(guest,'convidado-demo: Olá da segunda sessão.');});
await check('QA07','Sair e entrar recupera uma ocorrência de cada mensagem',guest,async()=>{await submit(guest,'Sair');await heading(guest,'Entrar');await login(guest,'convidado-demo',signupSecret);await heading(guest,'Olá, convidado-demo');for(const s of ['mentor-demo: Olá da primeira sessão.','convidado-demo: Olá da segunda sessão.']){await status(guest,s);assert.equal(await guest.getByText(s,{exact:true}).count(),1);}});
assert.equal(report.casos.length,7);
await wait(2500);
}catch(e){process.exitCode=1;console.error(e instanceof Error&&e.message.includes('Chromium não')?e.message:'Fluxo incompleto. Confira o relatório.');}
finally{
 report.fim=new Date().toISOString();
 for(const id of allIds)if(!report.casos.some(c=>c.id===id))report.casos.push({id,titulo:'Etapa dependente não executada',status:'Não executado',fim:report.fim});
 await browser?.close();server.kill();
 await writeFile(new URL('relatorio.json',output),JSON.stringify(report,null,2)+'\n');
 const rows=report.casos.map(x=>'| '+x.id+' | '+x.titulo+' | '+x.status+' | '+x.fim+' | '+(x.evidencia?'[Captura]('+x.evidencia+')':'—')+' |');
 await writeFile(new URL('README.md',output),'# Evidência da demo\n\n'+report.escopo+'\n\nModo: '+report.modo+' · '+(report.navegadorVisivel?'janela visível':'segundo plano')+'\n\nAmbiente: '+(report.ambiente??'não iniciado')+' · '+(report.navegador??'navegador não iniciado')+'\n\n| ID | Critério | Resultado | Horário UTC | Evidência |\n|---|---|---|---|---|\n'+rows.join('\n')+'\n\nVeja relatorio.json para horários e hashes.\n');
}
