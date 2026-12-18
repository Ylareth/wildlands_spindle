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

// Runs in Spindle's backend. Data is private to the authenticated user and chat.
const queues=new Map();
const scopePath=scope=>'state/'+scope+'.json';
spindle.onFrontendMessage((message,userId)=>{
 if(!message||!['wl_load','wl_change','wl_sync'].includes(message.type))return;
 const {scope,requestId}=message;
 const send=payload=>spindle.sendToFrontend({...payload,scope,requestId},userId);
 if(typeof scope!=='string'||!/^[A-Za-z0-9_-]{1,160}$/.test(scope)){send({type:'wl_error',error:'Invalid chat scope.'});return;}
 const key=String(userId)+':'+scope;
 const previous=queues.get(key)||Promise.resolve();
 const task=previous.catch(()=>{}).then(async()=>{
   try{
    let record;
    if(await spindle.userStorage.exists(scopePath(scope),userId)) record=await spindle.userStorage.getJson(scopePath(scope),{userId});
    else record=freshRecord();
    let note='';
    if(message.type==='wl_change'){
      record=transition(record,message.action,message.version);
      await spindle.userStorage.setJson(scopePath(scope),record,{userId});
    }
    // Explicit, opt-in action only: write one chat macro; no chat content changes.
    if(message.type==='wl_sync'){
      if(scope==='demo')throw Error('Open a chat before syncing a prompt macro.');
      await spindle.variables.chat.set(scope,'wildlands_state',summary(record.state));
      note='Macro saved. Sync again after edits.';
    }
    send({type:'wl_state',record,note});
   }catch(e){send({type:'wl_error',error:e?.message||String(e)});}
 });
 queues.set(key,task);
 task.finally(()=>{if(queues.get(key)===task)queues.delete(key);});
});
spindle.log.info('Wildlands v0.1 ready');
