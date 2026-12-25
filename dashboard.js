'use strict';
const get=id=>document.getElementById(id);
function el(tag,text,cls){
  const node=document.createElement(tag);
  if(text!==undefined) node.textContent=text??'—';
  if(cls) node.className=cls;
  return node;
}
function table(id,headers,rows){
  const t=el('table'), head=t.createTHead().insertRow(), body=t.createTBody();
  for(const h of headers) head.append(el('th',h));
  for(const cells of rows){
    const row=body.insertRow();
    for(const cell of cells) row.insertCell().append(cell??'—');
  }
  if(!rows.length){const cell=body.insertRow().insertCell();cell.colSpan=headers.length;cell.textContent='No records match this view.'}
  get(id).replaceChildren(t);
}
const views=['Findings','Authentication','Files','All events'];
let report,view;
function render(){
  const findings=view==='Findings';
  get('level').hidden=!findings;
  for(const b of get('views').children)b.setAttribute('aria-pressed',String(b.textContent===view));
  const data=(findings?report.findings:[...report.events].reverse()).filter(e=>
    (!get('host').value||e.host===get('host').value)&&
    (!findings||!get('level').selectedIndex||get('level').value===e.severity)&&
    (view!=='Authentication'||['login_failed','admin_added'].includes(e.type))&&
    (view!=='Files'||e.type.startsWith('file_')));
  table('results',findings?['Time (UTC)','Host','Priority','Finding','Review']:['Time (UTC)','Host','Event','Detail'],data.map(e=>{
    const base=[e.time.slice(0,-1).replace('T',' '),e.host];
    if(!findings)return [...base,e.type,e.detail];
    const label=el('div',e.title);
    label.append(el('small',e.id+' · '+e.detail));
    return [...base,el('mark',e.severity,e.severity),label,e.action];
  }));
  get('summary').textContent=data.length+' records shown · Newest first · Overview totals cover the full dataset';
}
function show(input,source){
  const result=analyze(input);
  report={source,...result};
  view='Findings';
  get('mode').textContent=source;
  get('err').textContent='';
  const {endpoints,events,findings}=report;
  get('host').replaceChildren(new Option('All endpoints',''),...endpoints.map(p=>new Option(p.host,p.host)));
  get('level').selectedIndex=0;
  get('metrics').replaceChildren(...[
    ['Active endpoints',endpoints.filter(p=>p.status==='active').length+' / '+endpoints.length],
    ['Events',events.length],['Findings',findings.length],['Critical findings',findings.filter(f=>f.severity==='Critical').length]
  ].map(([name,n])=>{const a=el('article',name);a.append(el('b',n));return a}));
  table('hosts',['Endpoint','Status','SCA pass','Critical CVEs','High CVEs','Lab score'],endpoints.map(p=>
    [p.host,el('mark',p.status,p.status),p.sca===null?null:p.sca+'%',p.critical,p.high,el('strong',p.score)]));
  render();
}
for(const name of views){
  const b=el('button',name);b.onclick=()=>{view=name;render()};get('views').append(b);
}
get('host').onchange=get('level').onchange=render;
get('reset').onclick=()=>show(demo,'SYNTHETIC DEMO');
get('load').onclick=()=>get('file').click();
get('file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
    if(file.size>1000000)throw Error('Use a JSON file under 1 MB.');
    show(JSON.parse(await file.text()),'LOCAL IMPORT');
  }catch(error){get('err').textContent='Import failed. Previous data retained. '+error.message}
  e.target.value='';
};
get('save').onclick=()=>{
  const a=el('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
  a.download='soc-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
show(demo,'SYNTHETIC DEMO');
