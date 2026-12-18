const WL_STYLE=".wl{--base:#13201e;--panel:#1b2b28;--panel2:#223530;--edge:#365047;--ink:#eef4ee;--mute:#a5b8af;--accent:#a7d6ac;--amber:#e6c182;--hot:#efaaa0;color:var(--ink);background:var(--base);box-sizing:border-box;font:14px/1.5 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;min-height:100%;padding:14px;max-width:100%;overflow-wrap:anywhere;isolation:isolate}\n.wl *{box-sizing:border-box}\n.wl h1,.wl h2,.wl h3,.wl p{margin:0}\n.wl h1{font-size:25px;line-height:1.15;font-weight:720;letter-spacing:-.7px}\n.wl h2{font-size:17px;font-weight:670;margin-bottom:8px}\n.wl h3{font-size:15px;font-weight:650}\n.wl .wl-hero{background:linear-gradient(145deg,#29483b,#1b2b28 68%);border:1px solid var(--edge);border-radius:16px;padding:17px;display:grid;grid-template-columns:1fr auto;align-items:start;gap:14px}\n.wl .wl-eyebrow{font-size:10px;font-weight:700;color:var(--accent);letter-spacing:1.2px;text-transform:uppercase}\n.wl .wl-sub{color:var(--mute);font-size:12px}\n.wl .wl-chip{display:inline-block;font-size:11px;line-height:1.2;font-weight:650;padding:5px 8px;border:1px solid var(--edge);border-radius:999px;color:var(--accent);background:#193329;white-space:normal;text-align:center}\n.wl .wl-chip.alert{color:var(--hot);background:#422b28;border-color:#80504b}\n.wl .wl-chip.warn{color:var(--amber);background:#403627;border-color:#776342}\n.wl .wl-nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:12px 0}\n.wl button{font:inherit;min-height:42px;border-radius:9px;border:1px solid var(--edge);padding:8px 11px;background:var(--panel2);color:var(--ink);cursor:pointer;line-height:1.2}\n.wl button:hover:not(:disabled){filter:brightness(1.15)}\n.wl button:focus-visible,.wl input:focus-visible,.wl select:focus-visible,.wl textarea:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.wl button:disabled{opacity:.52;cursor:not-allowed}\n.wl .wl-nav button{min-width:0;font-size:12px;padding:7px 2px;background:#1a2a27;color:var(--mute)}\n.wl .wl-nav button[aria-selected=\"true\"]{background:#345b47;color:#def5dc;border-color:#79a987}\n.wl .wl-primary{background:#a7d6ac;color:#13271a;border-color:#a7d6ac;font-weight:700}\n.wl .wl-danger{color:var(--hot)}\n.wl .wl-card{border:1px solid var(--edge);background:var(--panel);padding:13px;border-radius:13px;margin:9px 0;min-width:0}\n.wl .wl-head,.wl .wl-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.wl .wl-row{margin-bottom:8px}\n.wl .wl-stack{display:grid;gap:8px}\n.wl .wl-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:8px}\n.wl .wl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.wl .wl-metric{background:#152421;border:1px solid #2d453d;border-radius:10px;padding:10px;min-width:0}\n.wl .wl-metric b{font-size:17px;display:block;line-height:1.3}\n.wl .wl-metric small{color:var(--mute);display:block;font-size:11px}\n.wl .wl-meter{height:8px;border-radius:99px;background:#0f1b18;margin:5px 0 10px;overflow:hidden}\n.wl .wl-meter span{display:block;height:100%;background:#90c59a;border-radius:99px}\n.wl .wl-meter.hostility span{background:#de8d80}\n.wl .wl-meter.affection span{background:#c59ab0}\n.wl .wl-meter.respect span{background:#d1bb7d}\n.wl .wl-meter.trust span{background:#8cb9d2}\n.wl .wl-label{font-size:12px;color:var(--mute);font-weight:550;display:flex;flex-direction:column;gap:4px;min-width:0}\n.wl input:not([type=checkbox]),.wl textarea,.wl select{font:inherit;color:var(--ink);background:#101d1a;border:1px solid var(--edge);border-radius:8px;padding:9px;width:100%;min-width:0;min-height:42px;color-scheme:dark;font-size:16px}\n.wl textarea{min-height:75px;resize:vertical;font-size:14px}\n.wl form{display:grid;gap:10px;margin-top:8px}\n.wl details{border:1px solid var(--edge);border-radius:12px;padding:11px;margin:9px 0;background:var(--panel)}\n.wl details summary{font-weight:650;cursor:pointer;padding:4px}\n.wl .wl-check{display:flex;align-items:flex-start;gap:10px;min-height:42px;padding:7px 0;border-top:1px solid #2f473e}\n.wl .wl-check input{flex:none;accent-color:#a7d6ac;width:20px;height:20px;margin:1px 0}\n.wl .wl-check:has(input:disabled){opacity:.6}\n.wl .wl-status{min-height:18px;font-size:12px;color:var(--mute);margin:7px 0}\n.wl .wl-status.error{color:var(--hot)}\n.wl .wl-timeline{border-left:2px solid var(--edge);padding-left:12px;margin-left:4px}\n.wl .wl-event{position:relative;padding:0 0 14px}\n.wl .wl-event::before{content:\"\";position:absolute;left:-18px;top:7px;width:10px;height:10px;border-radius:50%;background:#90c59a;border:2px solid var(--base)}\n.wl .wl-filter{margin-bottom:10px}\n.wl .wl-foot{margin-top:12px;border-top:1px solid var(--edge);padding-top:10px;color:var(--mute);font-size:11px}\n@media (max-width:300px){.wl{padding:9px}.wl .wl-nav{grid-template-columns:repeat(2,minmax(0,1fr))}.wl .wl-grid{grid-template-columns:1fr}}\n";
/* Wildlands v0.1 — shared, deterministic game state. No network or AI calls. */
const GATES = [
 ['Hostile Territory',['First hostile encounter','Territorial conflict','Direct confrontation between packs']],
 ['Uneasy Alliance',['Survived a common threat','Mutual competence acknowledged','Concealed encounter from own pack']],
 ['Divided Loyalties',['Voluntary meeting outside pack borders','Personal trust established','Consequences for secret encounters']],
 ['Blood Between Us',['Loss of a pack member','Conflict between affection and loyalty','Secret connection discovered']],
 ['The Price of Loyalty',['Decision about pack allegiance','Consequences for both packs']]
];
const RANKS=['Leader','Deputy','Healer','Sentinel','Hunter','Scout','Juvenile','Pup','Elder','Loner'];
const STATUSES=['Alive','Missing','Exiled','Deceased'];
const clone = x => JSON.parse(JSON.stringify(x));
const pad = n=>String(n).padStart(2,'0');
function timeLabel(s) {return pad(Math.floor(s.minute/60))+':'+pad(s.minute%60);}
function newId(s,prefix) {let i=1;while(s.some(x=>x.id===prefix+i))i++;return prefix+i;}
function initialState(){
 return {
  schema:1, title:'Where the Wild Ones Bleed', day:18, minute:1060, season:'Early winter',
  location:'Frozen Creek', temperature:-8, weather:'Light snowfall', prey:'Scarce', human:'Increasing', tension:'High',
  packs:[
   {id:'silver',name:'Silverwood',territory:'Wooded river valleys',food:65,standing:'Stable'},
   {id:'black',name:'Blackridge',territory:'Northern mountain ridge',food:80,standing:'Hostile'},
   {id:'ash',name:'Ashfall',territory:'Southern moorland',food:40,standing:'Unstable'}],
  wolves:[
   {id:'mira',name:'Mira',pack:'silver',rank:'Scout',age:3,status:'Alive',location:'Frozen Creek',traits:'Independent, loyal, observant',family:'',hunger:'Moderate',exhaustion:'Elevated',mobility:'Normal'},
   {id:'varek',name:'Varek',pack:'black',rank:'Deputy',age:4,status:'Alive',location:'Northern Ridge — last seen',traits:'Proud, territorial, uncompromising',family:'',hunger:'Low',exhaustion:'Low',mobility:'Normal'},
   {id:'aeron',name:'Aeron',pack:'silver',rank:'Leader',age:6,status:'Alive',location:'Den site',traits:'Traditional, protective',family:'',hunger:'Low',exhaustion:'Low',mobility:'Normal'},
   {id:'draven',name:'Draven',pack:'black',rank:'Leader',age:6,status:'Alive',location:'Mountain den',traits:'Strategic, severe',family:'',hunger:'Low',exhaustion:'Low',mobility:'Normal'},
   {id:'fenris',name:'Fenris',pack:'ash',rank:'Leader',age:5,status:'Alive',location:'Southern moorland',traits:'Opportunistic, patient',family:'',hunger:'Low',exhaustion:'Low',mobility:'Normal'},
   {id:'kael',name:'Kael',pack:'silver',rank:'Hunter',age:2,status:'Missing',location:'Eastern border — last seen',traits:'Impulsive, brave',family:'',hunger:'Unknown',exhaustion:'Unknown',mobility:'Unknown'}],
  relations:[{id:'r1',from:'varek',to:'mira',trust:12,respect:38,hostility:72,affection:0,note:'Reluctant respect; remains distrustful.'}],
  injuries:[{id:'i1',wolf:'mira',description:'Left flank — bite wound',day:16,severity:'Moderate',status:'Healing',note:'Pain during prolonged running.'}],
  gates:GATES.map((g,i)=>({name:g[0],items:g[1].map((label,j)=>({label,done:i===0||(i===1&&j===0)}))})),
  events:[
   {id:'e1',day:12,minute:840,title:'Kael disappeared',note:'Last seen near the eastern border.'},
   {id:'e2',day:14,minute:910,title:'Territorial dispute',note:'Blackridge accused Silverwood of trespassing.'},
   {id:'e3',day:16,minute:940,title:'Mira injured',note:'Sustained a bite wound.'},
   {id:'e4',day:18,minute:600,title:'First snowfall',note:'Prey migration has begun.'}]
 };
}
const freshRecord=()=>({version:0,state:initialState(),history:[]});
function activeGate(s){return s.gates.findIndex(g=>!g.items.every(i=>i.done));}
function plain(v,max=160){const t=String(v??'').trim();if(t.length>max)throw Error('Text is too long.');return t;}
function required(v,max=160){const t=plain(v,max);if(!t)throw Error('Please enter a value.');return t;}
function num(v,lo,hi,integer=true){const x=Number(v);if(v===''||v==null||!Number.isFinite(x)||x<lo||x>hi||(integer&&!Number.isInteger(x)))throw Error('Number outside allowed range.');return x;}
function one(v,choices){if(!choices.includes(v))throw Error('Invalid option.');return v;}
function byId(xs,id){const x=xs.find(q=>q.id===id);if(!x)throw Error('Record no longer exists.');return x;}
function nameOf(s,id){return s.wolves.find(w=>w.id===id)?.name||'Unknown';}
function log(s,title,note=''){s.events.push({id:newId(s.events,'e'),day:s.day,minute:s.minute,title,note});if(s.events.length>300)s.events.shift();}
function unique(xs,id,name){if(xs.some(x=>x.id!==id&&x.name.toLowerCase()===name.toLowerCase()))throw Error('Name already exists.');}
function applyAction(old,a){
 const s=clone(old);
 switch(a.type){
 case 'advance': {
   const m=num(a.minutes,1,10080), t=s.minute+m;
   s.day+=Math.floor(t/1440);s.minute=t%1440;break;
 }
 case 'world': {
   s.title=required(a.title);s.day=num(a.day,1,100000);s.minute=num(a.minute,0,1439);
   for(const k of ['season','location','weather','prey','human','tension'])s[k]=required(a[k]);
   s.temperature=num(a.temperature,-100,70,false);break;
 }
 case 'pack': {
   const p=a.id?byId(s.packs,a.id):{id:newId(s.packs,'p')};
   const name=required(a.name);unique(s.packs,p.id,name);
   Object.assign(p,{name,territory:required(a.territory),food:num(a.food,0,100),standing:required(a.standing)});
   if(!a.id)s.packs.push(p);break;
 }
 case 'wolf': {
   const w=a.id?byId(s.wolves,a.id):{id:newId(s.wolves,'w')};
   const before=clone(w), name=required(a.name);
   unique(s.wolves,w.id,name);
   const pack=a.pack===''?'':byId(s.packs,a.pack).id;
   const rank=one(a.rank,RANKS),status=one(a.status,STATUSES);
   if(pack&&status==='Alive'&&['Leader','Deputy'].includes(rank)&&s.wolves.some(q=>q.id!==w.id&&q.pack===pack&&q.status==='Alive'&&q.rank===rank))throw Error('This pack already has an active '+rank+'.');
   Object.assign(w,{name,pack,rank,status,age:num(a.age,0,30,false),location:plain(a.location),traits:plain(a.traits,1000),family:plain(a.family,500),hunger:w.hunger||'Unknown',exhaustion:w.exhaustion||'Unknown',mobility:w.mobility||'Unknown'});
   if(!a.id){s.wolves.push(w);log(s,name+' registered');}
   else if(before.status!==status||before.pack!==pack||before.rank!==rank){log(s,name+' — roster updated',[before.status+' → '+status,before.rank+' → '+rank].join('; '));}
   break;
 }
 case 'condition': {
   const w=byId(s.wolves,a.wolf);
   for(const k of ['hunger','exhaustion','mobility'])w[k]=required(a[k]);
   break;
 }
 case 'relation': {
   byId(s.wolves,a.from);byId(s.wolves,a.to);if(a.from===a.to)throw Error('Choose two different wolves.');
   const r=a.id?byId(s.relations,a.id):{id:newId(s.relations,'r')};
   if(s.relations.some(q=>q.id!==r.id&&q.from===a.from&&q.to===a.to))throw Error('This directed relationship already exists.');
   Object.assign(r,{from:a.from,to:a.to,note:plain(a.note,1000)});
   for(const k of ['trust','respect','hostility','affection'])r[k]=num(a[k],0,100);
   if(!a.id)s.relations.push(r);break;
 }
 case 'injury': {
   byId(s.wolves,a.wolf);
   const i=a.id?byId(s.injuries,a.id):{id:newId(s.injuries,'i'),day:s.day};
   Object.assign(i,{wolf:a.wolf,description:required(a.description),severity:one(a.severity,['Minor','Moderate','Severe','Critical']),status:one(a.status,['Active','Healing','Healed']),note:plain(a.note,1000)});
   if(!a.id){s.injuries.push(i);log(s,nameOf(s,a.wolf)+' injured',i.description);}
   break;
 }
 case 'gate': {
   const g=num(a.gate,0,s.gates.length-1),i=num(a.item,0,s.gates[g].items.length-1);
   const current=activeGate(s);
   if(current!==-1&&g>current)throw Error('That gate is locked.');
   if(typeof a.done!=='boolean')throw Error('Invalid milestone.');
   // Reopening a prior milestone invalidates downstream gates.
   s.gates[g].items[i].done=a.done;
   if(!a.done)for(let k=g+1;k<s.gates.length;k++)for(const item of s.gates[k].items)item.done=false;
   const next=activeGate(s);
   if(a.done&&next!==current)log(s,next===-1?'All gates completed':'Gate unlocked: '+s.gates[next].name);
   break;
 }
 case 'event':log(s,required(a.title),plain(a.note,2000));break;
 case 'reset':return initialState();
 default:throw Error('Unknown action.');
 }
 return s;
}
function transition(record, action, expectedVersion){
 if(record.version!==expectedVersion)throw Error('State changed elsewhere. Refresh and retry.');
 if(action.type==='undo'){
   if(!record.history.length)throw Error('Nothing to undo.');
   return {version:record.version+1,state:clone(record.history.at(-1)),history:record.history.slice(0,-1)};
 }
 return {version:record.version+1,state:applyAction(record.state,action),history:[...record.history.slice(-19),clone(record.state)]};
}
function summary(s){
 const gate=activeGate(s);
 const packs=s.packs.map(p=>p.name+' ('+p.territory+'; '+p.standing+')').join('; ');
 const roster=s.wolves.map(w=>w.name+' — '+(s.packs.find(p=>p.id===w.pack)?.name||'Unaffiliated')+', '+w.rank+', '+w.status).join('; ');
 const injuries=s.injuries.filter(i=>i.status!=='Healed').map(i=>nameOf(s,i.wolf)+': '+i.description+' ('+i.severity+', '+i.status+')').join('; ')||'None';
 return ['[WILDLANDS STATE — established facts; not narration]', 'Day '+s.day+' '+timeLabel(s)+' | '+s.season+' | '+s.location+' | '+s.weather+' | '+s.temperature+'°C', 'Packs: '+packs, 'Known roster: '+roster, 'Active injuries: '+injuries, 'Gate: '+(gate===-1?'Complete':s.gates[gate].name+'; remaining: '+s.gates[gate].items.filter(i=>!i.done).map(i=>i.label).join('; ')), 'Maintain gate order and character autonomy. Do not treat tracker metadata as character knowledge.'].join('\n');
}

const TABS=['World','Packs','Wolves','Relations','Health','Gates','Journal','Settings'];
function node(tag,klass,text){const el=document.createElement(tag);if(klass)el.className=klass;if(text!==undefined)el.textContent=String(text);return el;}
function add(parent,...children){for(const c of children)if(c)parent.append(c);return parent;}
function button(text,fn,klass=''){const b=node('button',klass,text);b.type='button';b.addEventListener('click',fn);return b;}
function card(...children){return add(node('section','wl-card'),...children);}
function row(...children){return add(node('div','wl-head'),...children);}
function sub(text){return node('p','wl-sub',text);}
function badge(text){const c=['Missing','Severe','Critical','Hostile','High','Deceased'].includes(text)?'alert':['Scarce','Elevated','Unstable','Exiled','Moderate','Active','Increasing','Healing','Locked'].includes(text)?'warn':'';return node('span','wl-chip '+c,text);}
function metric(label,value){return add(node('div','wl-metric'),node('small','',label),node('b','',value));}
function grid(...children){return add(node('div','wl-grid'),...children);}
function meter(label,value,cls=''){const bar=add(node('div','wl-meter '+cls),node('span'));bar.setAttribute('role','meter');bar.setAttribute('aria-label',label);bar.setAttribute('aria-valuenow',String(value));bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.firstChild.style.width=value+'%';return add(node('div'),row(sub(label),sub(value+'/100')),bar);}
function optionList(values){return values.map(x=>typeof x==='string'?[x,x]:x);}
function field(key,label,value,opts={}){
 let input;
 if(opts.options){input=node('select');for(const [v,t] of optionList(opts.options)){const o=node('option','',t);o.value=v;input.append(o);}}
 else if(opts.area)input=node('textarea');
 else{input=node('input');input.type=opts.type||'text';if(opts.min!==undefined)input.min=String(opts.min);if(opts.max!==undefined)input.max=String(opts.max);if(opts.step!==undefined)input.step=String(opts.step);}
 input.value=String(value??'');input.name=key;input.required=!!opts.required;
 return add(node('label','wl-label',label),input);
}
function details(label,content,open=false){const e=add(node('details'),node('summary','',label),content);e.open=open;return e;}
function form(fields,submit,label='Save changes'){
 const f=add(node('form'),...fields);const b=node('button','wl-primary',label);b.type='submit';f.append(b);
 f.addEventListener('submit',e=>{e.preventDefault();submit(Object.fromEntries(new FormData(f).entries()));});
 return f;
}
function mountWildlands(root,transport,{preview=false}={}){
 let record=null,tab='World',notice='Waiting for server…',error=false,busy=false,scope='demo',sequence=0,request=null,timer=null,wolfFilter='all',healthWolf='mira';
 root.classList.add('wl');root.setAttribute('aria-label','Wildlands RPG tracker');
 function ask(kind,action){
  if(busy)return;
  busy=true;error=false;notice=kind==='wl_change'?'Saving…':'Loading…';render();
  request=String(++sequence);
  const id=request;
  clearTimeout(timer);
  timer=setTimeout(()=>{if(request===id){busy=false;request=null;error=true;notice='No server response. Refresh to retry.';render();}},7000);
  try{transport.send({type:kind,scope,requestId:id,action,version:record?.version});}
  catch(e){clearTimeout(timer);request=null;busy=false;error=true;notice=e.message;render();}
 }
 function change(a){if(record)ask('wl_change',a);}
 function load(newScope=scope){
  if(newScope!==scope){clearTimeout(timer);record=null;busy=false;request=null;scope=newScope;wolfFilter='all';healthWolf='mira';}
  if(!busy)ask('wl_load');
 }
 function receive(m){
  if(!m||m.scope!==scope||m.requestId!==request)return;
  clearTimeout(timer);request=null;busy=false;
  if(m.type==='wl_state'){record=m.record;notice=m.note||'Saved state · revision '+record.version;error=false;}
  else{notice=m.error||'Unknown error';error=true;}
  render();
 }
 const unsub=transport.subscribe(receive);
 function packName(s,id){return s.packs.find(p=>p.id===id)?.name||'Unaffiliated';}
 function packOptions(s){return [['','Unaffiliated'],...s.packs.map(p=>[p.id,p.name])];}
 function wolfOptions(s){return s.wolves.map(w=>[w.id,w.name]);}
 function packEditor(p={}){
   return form([field('name','Pack name',p.name,{required:true}),field('territory','Territory',p.territory,{required:true}),grid(field('food','Food reserves (%)',p.food??50,{type:'number',min:0,max:100,required:true}),field('standing','Standing',p.standing??'Stable',{required:true}))],v=>change({type:'pack',id:p.id,...v}),p.id?'Save pack':'Add pack');
 }
 function wolfEditor(s,w={}){
   return form([field('name','Name',w.name,{required:true}),grid(field('pack','Pack',w.pack??'',{options:packOptions(s)}),field('rank','Rank',w.rank??'Loner',{options:RANKS})),grid(field('age','Age in years',w.age??3,{type:'number',min:0,max:30,step:.1,required:true}),field('status','Status',w.status??'Alive',{options:STATUSES})),field('location','Last known location',w.location),field('traits','Appearance / personality',w.traits,{area:true}),field('family','Family / mate',w.family,{area:true})],v=>change({type:'wolf',id:w.id,...v}),w.id?'Save wolf':'Add wolf');
 }
 function relationEditor(s,r={}){
   return form([grid(field('from','From wolf',r.from||s.wolves[0]?.id,{options:wolfOptions(s)}),field('to','Towards wolf',r.to||s.wolves[1]?.id,{options:wolfOptions(s)})),grid(...['trust','respect','hostility','affection'].map(k=>field(k,k[0].toUpperCase()+k.slice(1)+' (0–100)',r[k]??0,{type:'number',min:0,max:100,required:true}))),field('note','Reason / note',r.note,{area:true})],v=>change({type:'relation',id:r.id,...v}),r.id?'Save relationship':'Add relationship');
 }
 function injuryEditor(s,i={}){
   return form([field('wolf','Wolf',i.wolf||healthWolf,{options:wolfOptions(s)}),field('description','Injury',i.description,{required:true}),grid(field('severity','Severity',i.severity??'Moderate',{options:['Minor','Moderate','Severe','Critical']}),field('status','Status',i.status??'Active',{options:['Active','Healing','Healed']})),field('note','Effects / healing notes',i.note,{area:true})],v=>change({type:'injury',id:i.id,...v}),i.id?'Save injury':'Add injury');
 }
 function world(s,body){
   add(body,card(node('h2','','The Northern Valley'),grid(metric('Season',s.season),metric('Time',timeLabel(s)),metric('Temperature',s.temperature+' °C'),metric('Current location',s.location)),sub(s.weather)),card(node('h2','','World conditions'),row(sub('Prey availability'),badge(s.prey)),row(sub('Human activity'),badge(s.human)),row(sub('Territorial tension'),badge(s.tension))),card(node('h2','','Story clock'),sub('Advance only when time passes in the story.'),add(node('div','wl-actions'),button('+1 hour',()=>change({type:'advance',minutes:60})),button('+6 hours',()=>change({type:'advance',minutes:360})),button('+1 day',()=>change({type:'advance',minutes:1440})))));
   const date=field('clock','Time',timeLabel(s),{type:'time',required:true});
   const f=form([field('title','Story title',s.title,{required:true}),grid(field('day','Story day',s.day,{type:'number',min:1,required:true}),date),grid(field('season','Season',s.season,{required:true}),field('temperature','Temperature (°C)',s.temperature,{type:'number',min:-100,max:70,step:.1,required:true})),field('location','Scene location',s.location,{required:true}),field('weather','Weather',s.weather,{required:true}),field('prey','Prey availability',s.prey,{required:true}),field('human','Human activity',s.human,{required:true}),field('tension','Territorial tension',s.tension,{required:true})],v=>{const [h,m]=v.clock.split(':').map(Number);delete v.clock;change({type:'world',...v,minute:h*60+m});});
   body.append(details('Edit world state',f));
   const territories=card(node('h2','','Territories'));
   for(const p of s.packs)territories.append(add(node('div','wl-metric'),node('b','',p.name),sub(p.territory)));
   body.append(territories);
 }
 function packs(s,body){
   for(const p of s.packs){
    const members=s.wolves.filter(w=>w.pack===p.id&&['Alive','Missing'].includes(w.status));
    const leader=members.find(w=>w.rank==='Leader'&&w.status==='Alive');
    const ranks=RANKS.filter(r=>members.some(w=>w.rank===r)).map(r=>r+': '+members.filter(w=>w.rank===r).map(w=>w.name+(w.status==='Missing'?' (missing)':'')).join(', '));
    body.append(card(row(node('h2','',p.name),badge(p.standing)),sub(p.territory),sub(members.length+' registered members · Leader: '+(leader?.name||'Vacant')),meter('Food reserves',p.food),...ranks.map(r=>sub(r)),details('Edit pack',packEditor(p))));
   }
   body.append(details('+ Add pack',packEditor()));
 }
 function wolves(s,body){
   const f=field('filter','Filter roster',wolfFilter,{options:[['all','All wolves'],['active','Living / missing'],['archive','Exiled / deceased'],...s.packs.map(p=>[p.id,p.name])]});
   f.querySelector('select').addEventListener('change',e=>{wolfFilter=e.target.value;render();});body.append(f);
   const filtered=s.wolves.filter(w=>wolfFilter==='all'||(wolfFilter==='active'&&['Alive','Missing'].includes(w.status))||(wolfFilter==='archive'&&['Exiled','Deceased'].includes(w.status))||w.pack===wolfFilter);
   if(!filtered.length)body.append(sub('No wolves in this view.'));
   for(const w of filtered)body.append(card(row(node('h3','',w.name),badge(w.status)),sub(packName(s,w.pack)+' · '+w.rank+' · '+w.age+' years'),sub(w.location||'Location unknown'),w.traits?node('p','',w.traits):null,details('View / edit wolf',wolfEditor(s,w))));
   body.append(details('+ Register wolf',wolfEditor(s)));
 }
 function relations(s,body){
   for(const r of s.relations)body.append(card(node('h2','',nameOf(s,r.from)+' → '+nameOf(s,r.to)),...['trust','respect','hostility','affection'].map(k=>meter(k[0].toUpperCase()+k.slice(1),r[k],k)),sub(r.note),details('Edit relationship',relationEditor(s,r))));
   body.append(details('+ Add directed relationship',relationEditor(s)));
 }
 function health(s,body){
   if(!s.wolves.some(w=>w.id===healthWolf))healthWolf=s.wolves[0]?.id;
   const control=field('wolf','Select wolf',healthWolf,{options:wolfOptions(s)});
   control.querySelector('select').addEventListener('change',e=>{healthWolf=e.target.value;render();});body.append(control);
   const w=s.wolves.find(w=>w.id===healthWolf);if(!w)return;
   body.append(card(node('h2','',w.name+' · Physical condition'),...['hunger','exhaustion','mobility'].map(k=>row(sub(k[0].toUpperCase()+k.slice(1)),badge(w[k]))),details('Edit condition',form(['hunger','exhaustion','mobility'].map(k=>field(k,k[0].toUpperCase()+k.slice(1),w[k],{required:true})),v=>change({type:'condition',wolf:w.id,...v})))));
   const injuries=s.injuries.filter(i=>i.wolf===w.id);
   if(!injuries.length)body.append(sub('No recorded injuries.'));
   for(const i of injuries)body.append(card(row(node('h3','',i.description),badge(i.status)),sub('Day '+i.day+' · '+i.severity),node('p','',i.note),details('Edit injury',injuryEditor(s,i))));
   body.append(details('+ Record injury',injuryEditor(s)));
 }
 function gates(s,body){
   const current=activeGate(s);
   for(const [g,gate] of s.gates.entries()){
    const n=gate.items.filter(i=>i.done).length,complete=n===gate.items.length,locked=current!==-1&&g>current;
    const c=card(row(node('h3','','Gate '+(g+1)+' · '+gate.name),badge(complete?'Complete':locked?'Locked':'Active')),sub(n+' of '+gate.items.length+' fulfilled'));
    for(const [i,it] of gate.items.entries()){
     const cb=node('input');cb.type='checkbox';cb.checked=it.done;cb.disabled=locked||busy;cb.addEventListener('change',()=>change({type:'gate',gate:g,item:i,done:cb.checked}));c.append(add(node('label','wl-check'),cb,node('span','',it.label)));
    }
    body.append(c);
   }
   body.append(sub('Completing every milestone unlocks the following gate. Unchecking an earlier milestone resets downstream progress. Undo restores the previous state.'));
 }
 function journal(s,body){
   const t=node('div','wl-timeline');for(const e of [...s.events].reverse())t.append(add(node('article','wl-event'),sub('Day '+e.day+' · '+pad(Math.floor(e.minute/60))+':'+pad(e.minute%60)),node('h3','',e.title),sub(e.note)));
   body.append(card(node('h2','','Story journal'),t),details('+ Add event',form([field('title','Event title','',{required:true}),field('note','Details','',{area:true})],v=>change({type:'event',...v}),'Record event')));
 }
 function settings(s,body){
   const area=node('textarea');area.value=summary(s);area.readOnly=true;area.rows=9;area.setAttribute('aria-label','Current prompt context');
   const copy=button('Copy context',async()=>{try{await navigator.clipboard.writeText(area.value);notice='Context copied.';error=false;}catch{area.focus();area.select();notice='Select and copy the context manually.';}root.querySelector('.wl-status').textContent=notice;});
   body.append(card(node('h2','','Prompt integration'),sub('Manual mode: no AI calls or automatic chat edits.'),area,add(node('div','wl-actions'),copy,preview?null:button('Sync chat macro',()=>ask('wl_sync'))),sub(preview?'Preview has no Lumiverse chat connection.':'Paste {{getchatvar::wildlands_state}} into a prompt block. Sync again after edits.')));
   body.append(card(node('h2','','Data controls'),sub('Changes are stored per chat. Undo keeps the last 20 saved states.'),add(node('div','wl-actions'),button('Undo last change',()=>change({type:'undo'})),button('Reload saved state',()=>load()),button('Reset demo data',()=>{if(window.confirm('Replace this scope with the original sample data? You can undo this reset.'))change({type:'reset'});},'wl-danger'))));
 }
 function render(){
   const s=record?.state;
   root.replaceChildren();
   const hero=add(node('header','wl-hero'),add(node('div'),node('div','wl-eyebrow','Wilderness RPG'),node('h1','','Wildlands'),sub(s?.title||'RPG Companion')),badge(s?'Day '+s.day:'v0.1'));
   root.append(hero);
   const n=node('nav','wl-nav');n.setAttribute('aria-label','Tracker sections');for(const t of TABS){const b=button(t,()=>{tab=t;render();});b.setAttribute('aria-selected',String(t===tab));b.disabled=busy;n.append(b);}root.append(n);
   const status=node('div','wl-status'+(error?' error':''),notice);status.setAttribute('role','status');root.append(status);
   if(!s){root.append(button('Refresh',()=>load()));return;}
   const b=node('main');root.append(b);
   ({World:world,Packs:packs,Wolves:wolves,Relations:relations,Health:health,Gates:gates,Journal:journal,Settings:settings}[tab])(s,b);
   if(busy)for(const e of b.querySelectorAll('button,input,textarea,select'))e.disabled=true;
   root.append(add(node('footer','wl-foot'),node('span','',preview?'Local browser preview · v0.1':'Manual mode · '+(scope==='demo'?'Demo scope (no chat)':'Current chat')+' · v0.1'),add(node('div','wl-actions'),button('↻ Refresh',()=>load()))));
 }
 render();
 return {load,dispose(){clearTimeout(timer);unsub();root.replaceChildren();root.classList.remove('wl');}};
}

export function setup(ctx){
 const removeStyle=ctx.dom.addStyle(WL_STYLE);
 const tab=ctx.ui.registerDrawerTab({
  id:'wildlands',title:'Wildlands RPG Companion',shortName:'Wildlands',headerTitle:'Wildlands',
  description:'Track wolves, packs, world state and story gates',
  keywords:['wolf','rpg','tracker','gates','pack']
 });
 const view=mountWildlands(tab.root,{send:m=>ctx.sendToBackend(m),subscribe:h=>ctx.onBackendMessage(h)});
 const getScope=()=>ctx.composer?.getState?.()?.chatId||'demo';
 const refresh=()=>view.load(getScope());
 let lastScope=getScope();
 const stopComposer=ctx.composer?.onChange?.(state=>{
   const next=state.chatId||'demo';if(next!==lastScope){lastScope=next;view.load(next);}
 });
 const stopTab=tab.onActivate(refresh);
 const action=ctx.ui.registerInputBarAction?.({id:'open_wildlands',label:'Open Wildlands'});
 const stopAction=action?.onClick(()=>{tab.activate();refresh();});
 // Startup may race the backend. The user can retry with Refresh.
 queueMicrotask(refresh);
 return ()=>{stopComposer?.();stopTab?.();stopAction?.();action?.destroy();view.dispose();tab.destroy();removeStyle();};
}
