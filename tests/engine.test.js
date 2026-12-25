const test=require('node:test');
const assert=require('node:assert/strict');
const {analyze,rules}=require('../engine');
const demo=require('../examples/demo.json');
const sample=()=>structuredClone(demo);
test('browser and CLI use identical fixtures',()=>{
  const js=require('node:fs').readFileSync(__dirname+'/../sample.js','utf8');
  assert.deepEqual(JSON.parse(js.slice('const demo = '.length)),demo);
});
test('all seven rules and score calculations',()=>{
  const result=analyze(demo);
  assert.deepEqual(result.findings.map(f=>f.id).sort(),Object.values(rules).map(r=>r[0]).sort());
  assert.deepEqual(result.endpoints.map(p=>p.score),[76,79]);
});
test('events can arrive out of order',()=>{
  const d=sample();d.events.reverse();assert.deepEqual(analyze(d),analyze(demo));
});
test('inclusive five minute boundary, suppress repeated threshold crossings',()=>{
  const d=sample();d.events=d.events.slice(0,3);
  d.events[2].time='2026-12-15T09:12:00Z';
  d.events.push({...d.events[2]});
  assert.equal(analyze(d).findings.length,1);
  d.events.pop();d.events[2].time='2026-12-15T09:12:01Z';
  assert.equal(analyze(d).findings.length,0);
});
test('separate accounts and hosts',()=>{
  for(const edit of [{host:'LINUX-01'},{detail:'other'}]){
    const d=sample();Object.assign(d.events[1],edit);
    assert.ok(!analyze(d).findings.some(f=>f.id==='DET-001'));
  }
});
test('unknown posture is not scored',()=>{
  for(const edit of [{status:'offline'},{status:'unknown'},{sca:null},{critical:null},{high:null}]){
    const d=sample();Object.assign(d.endpoints[0],edit);assert.equal(analyze(d).endpoints[0].score,null);
  }
});
test('reject malformed input and unknown events',()=>{
  for(const edit of [{time:'2026-02-30T12:00:00Z'},{host:'unknown'},{type:'constructor'},{detail:''}]){
    const d=sample();Object.assign(d.events[0],edit);assert.throws(()=>analyze(d));
  }
  const d=sample();d.endpoints.push(d.endpoints[0]);assert.throws(()=>analyze(d));
});
test('empty capture and report replay',()=>{
  assert.deepEqual(analyze({...demo,events:[]}).findings,[]);
  assert.deepEqual(analyze(analyze(demo)),analyze(demo));
});
