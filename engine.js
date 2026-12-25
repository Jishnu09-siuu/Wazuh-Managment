'use strict';
const rules = {
  login_failed: ['DET-001','High','Repeated login failures','Check the account owner and nearby successful logins.'],
  admin_added: ['DET-002','High','Administrator added','Verify the change ticket and the granting identity.'],
  file_modified: ['DET-003','High','Monitored file changed','Compare the hash and approved change history.'],
  service_stopped: ['DET-004','Critical','Security service stopped','Check maintenance records and confirm service health.'],
  file_created: ['DET-005','Medium','Monitored file created','Verify file ownership and expected purpose.'],
  agent_offline: ['DET-006','Medium','Agent disconnected','Check connectivity and confirm the latest heartbeat.'],
  file_deleted: ['DET-007','High','Monitored file deleted','Check authorization and backup availability.']
};
function analyze(input) {
  const {endpoints,events}=input;
  if(!Array.isArray(endpoints)||!endpoints.length||!Array.isArray(events))
    throw Error('Expected endpoints and events arrays. See examples/demo.json.');
  const hosts=new Set();
  const valid=s=>typeof s==='string' && s.length<=300 && s.trim().length>0;
  for(const p of endpoints){
    if(!p || !valid(p.host)||hosts.has(p.host)||!['active','offline','unknown'].includes(p.status)
      || ![p.critical,p.high,p.sca].every(n=>n===null || (Number.isSafeInteger(n)&&n>=0)) || p.sca>100)
      throw Error('Invalid or duplicate endpoint. Check status, counts and SCA percentage.');
    hosts.add(p.host);
  }
  const sorted=events.map((e,i)=>{
    if(!e || !hosts.has(e.host)||!valid(e.type)||(!Object.hasOwn(rules,e.type)&&e.type!=='agent_online')
      ||!valid(e.detail)||!valid(e.time)||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(e.time)
      ||!Number.isFinite(Date.parse(e.time))||new Date(e.time).toISOString().replace('.000Z','Z')!==e.time)
      throw Error('Check event '+(i+1)+' for a known host, type, UTC time and detail.');
    return {host:e.host,type:e.type,time:e.time,detail:e.detail};
  }).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time));
  const windows=new Map(), findings=[];
  for(const e of sorted){
    if(e.type==='agent_online') continue;
    if(e.type==='login_failed'){
      const key=JSON.stringify([e.host,e.detail]), now=Date.parse(e.time);
      const times=(windows.get(key)||[]).filter(t=>now-t<=300000);
      times.push(now);
      windows.set(key,times.slice(-3));
      if(times.length!==3) continue;
    }
    const [id,severity,title,action]=rules[e.type];
    findings.push({...e,id,severity,title,action});
  }
  const posture=endpoints.map(({host,status,sca,critical,high})=>{
    const local=findings.filter(f=>f.host===host);
    const risk=local.reduce((n,f)=>n+({Critical:25,High:10,Medium:5}[f.severity]),0);
    const changes=local.filter(f=>f.type.startsWith('file_')).length;
    const score=status!=='active'||[sca,critical,high].includes(null)?null:Math.round(
      .30*Math.max(0,100-30*critical-10*high)+.25*sca+.20*Math.max(0,100-risk)
      +.15*Math.max(0,100-20*changes)+10);
    return {host,status,sca,critical,high,score};
  });
  return {endpoints:posture,events:sorted,findings:findings.reverse()};
}
if(typeof module!=='undefined') module.exports={analyze,rules};
