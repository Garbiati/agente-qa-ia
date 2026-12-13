import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';

const source=new URL('../README.md',import.meta.url);
const base=new URL('https://github.com/Garbiati/agente-qa-ia/blob/v0.1.1/');
const htmlEsc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function inline(s){
 return htmlEsc(s).replace(/\[([^\]]+)\]\(([^ )]+)\)/g,(_,label,target)=>{
  const url=new URL(target,base);
  return url.protocol==='https:'||url.protocol==='http:'?'<a href="'+htmlEsc(url.href)+'">'+label+'</a>':label;
 }).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>');
}
const blocks=[];
let pre=null,table=null;
function closeTable(){if(table){blocks.push('<table>'+table.join('')+'</table>');table=null;}}
for(const line of (await readFile(source,'utf8')).split('\n')){
 if(line.startsWith('```')){closeTable();if(pre===null)pre=[];else{blocks.push('<pre>'+htmlEsc(pre.join('\n'))+'</pre>');pre=null;}continue;}
 if(pre!==null){pre.push(line);continue;}
 if(line.startsWith('|')){
  table??=[];const cells=line.slice(1,-1).split('|').map(s=>s.trim());
  if(cells.every(c=>/^[-:]+$/.test(c)))continue;
  const tag=table.length?'td':'th';table.push('<tr>'+cells.map(c=>'<'+tag+'>'+inline(c)+'</'+tag+'>').join('')+'</tr>');continue;
 }
 closeTable();if(!line)continue;
 if(line.startsWith('# '))blocks.push('<h1>'+inline(line.slice(2))+'</h1>');
 else if(line.startsWith('## '))blocks.push('<h2>'+inline(line.slice(3))+'</h2>');
 else if(line.startsWith('> '))blocks.push('<blockquote>'+inline(line.slice(2))+'</blockquote>');
 else blocks.push('<p>'+inline(line)+'</p>');
}
closeTable();
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();
 await page.route('**/*',route=>route.abort());
 await page.setContent('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Agente de QA com IA · primeiro teste</title><style>@page{size:A4;margin:15mm 16mm 16mm}body{font:11pt/1.48 system-ui,sans-serif;color:#213445} h1{color:#112d49;font-size:23pt;margin:0 0 9pt}h2{color:#173755;font-size:15pt;margin:12pt 0 4pt;break-after:avoid}p{margin:0 0 7pt;orphans:2;widows:2}pre,blockquote,table{break-inside:avoid}pre,blockquote{margin:5pt 0 8pt;padding:8pt;background:#eff5f7}a{color:#12547e}code,pre{font:10pt/1.5 monospace}table{width:100%;border-collapse:collapse;margin:5pt 0 8pt}td,th{border:1px solid #b6c8d3;padding:5pt;text-align:left}th{background:#e7f1f4}</style><body>'+blocks.join('')+'</body></html>');
 await page.pdf({path:fileURLToPath(new URL('../guia/guia-agente-qa-ia.pdf',import.meta.url)),preferCSSPageSize:true,printBackground:true});
}finally{await browser.close();}
