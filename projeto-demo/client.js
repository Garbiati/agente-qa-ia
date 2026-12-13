const ui=document.querySelector('#app'), feedback=document.querySelector('#feedback');
let invite=new URLSearchParams(location.hash.slice(1)).get('convite');
if(location.hash)history.replaceState(null,'','/');
let ws=null;
async function api(name,body){
 const r=await fetch('/api/'+name,body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 const data=await r.json();if(!r.ok)throw Error(data.error);return data;
}
const show=v=>{feedback.textContent=v;};
function form(handler){ui.querySelector('form').addEventListener('submit',async e=>{
 e.preventDefault();show('');const form=e.currentTarget;const button=form.querySelector('button');button.disabled=true;
 try{await handler(Object.fromEntries(new FormData(form)));}catch(err){show(err.message);}finally{button.disabled=false;}
});}
async function view(){
 const state=await api('session');show('');
 if(!state.name){
  const signup=Boolean(invite);
  ui.innerHTML='<h2>'+(signup?'Criar conta':'Entrar')+'</h2><form><p><label>Usuário <input required name="name"></label></p><p><label>Senha <input type="password" required name="password"></label></p>'+
    (signup?'<p><label>Confirmar senha <input type="password" required name="confirm"></label></p>':'')+'<button>'+(signup?'Criar conta':'Entrar')+'</button></form>';
  form(async data=>{await api(signup?'signup':'login',signup?{...data,code:invite}:data);invite=null;await view();});return;
 }
 ui.innerHTML='<h2 id="identity"></h2><button id="exit">Sair</button><p id="connection" role="status">Conectando…</p><p><label>Pessoa <select id="people"></select></label> <button id="update">Atualizar pessoas</button></p><ul id="messages" aria-label="Mensagens"></ul><form><label>Mensagem <input required name="text" maxlength="500"></label> <button disabled>Enviar</button></form>';
 ui.querySelector('#identity').textContent='Olá, '+state.name;
 const people=ui.querySelector('#people');
 async function updatePeople(){const data=await api('session');people.replaceChildren(...data.people.map(n=>new Option(n,n)));}
 await updatePeople();ui.querySelector('#update').onclick=updatePeople;
 if(state.name==='mentor-demo'){
  const lead=document.createElement('p');lead.innerHTML='<button id="invite">Gerar convite</button> <label>Link de convite <input id="invite-value" type="password" readonly></label> <button id="copy">Copiar link</button>';ui.prepend(lead);
  lead.querySelector('#copy').onclick=async()=>{const value=lead.querySelector('input').value;if(!value)return;try{await navigator.clipboard.writeText(value);show('Link copiado');}catch{show('Não foi possível copiar o link neste navegador');}};
  lead.querySelector('button').onclick=async()=>{try{lead.querySelector('input').value=(await api('invite',{})).url;show('Convite gerado');}catch(err){show(err.message);}};
 }
 const seen=new Set(), list=ui.querySelector('#messages');
 function append(item){if(seen.has(item.id))return;seen.add(item.id);const li=document.createElement('li');li.textContent=item.from+': '+item.text;list.append(li);}
 const current=new WebSocket(location.origin.replace('http:','ws:')+'/chat');ws=current;
 current.onmessage=e=>append(JSON.parse(e.data));
 current.onopen=()=>{ui.querySelector('#connection').textContent='Conectado';ui.querySelector('form button').disabled=false;};
 current.onclose=()=>{if(ws===current){ui.querySelector('#connection').textContent='Desconectado';ui.querySelector('form button').disabled=true;}};
 for(const m of await api('history'))append(m);
 form(async data=>{if(current.readyState!==WebSocket.OPEN||!people.value)throw Error('Escolha uma pessoa conectada ao demo.');current.send(JSON.stringify({to:people.value,text:data.text}));ui.querySelector('input[name=text]').value='';});
 ui.querySelector('#exit').onclick=async()=>{ws=null;current.close();await api('logout',{});await view();};
}
view().catch(()=>show('Não foi possível abrir o demo.'));
