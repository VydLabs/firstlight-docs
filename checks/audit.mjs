import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const file=process.argv[2]
assert.ok(file,'Usage: npm run auditlog -- runs/public/shift.jsonl')
const rows=readFileSync(file,'utf8').trim().split(/\r?\n/).map(line=>JSON.parse(line))
const first=rows[0],last=rows.at(-1)
assert.ok(first.runId)
assert.equal(first.event,'start')
assert.equal(last.event,'finish')
let prev=Date.parse(first.ts),cycles=0
const start=prev,seen=new Set()
for(const [i,row] of rows.entries()){
  const now=Date.parse(row.ts)
  assert.equal(row.runId,first.runId)
  assert.ok(now>=prev && now-prev<=20*60000,'Invalid timestamp or gap >20 min at line '+(i+1))
  assert.ok(now>=Date.parse('2026-12-17T00:01:00+05:30') && now<Date.parse('2026-12-24T00:00:00+05:30') && now<=Date.now(),'Outside event or future timestamp')
  assert.ok(!['resume','manual','stop'].includes(row.event),'Use an uninterrupted shift')
  if(i>0) assert.notEqual(row.event,'start')
  if(i<rows.length-1) assert.notEqual(row.event,'finish')
  if(row.event==='cycle_done'){
    assert.ok(row.cycleId && !seen.has(row.cycleId) && row.checked>0 && row.receipt==='passed','Missing checks or duplicate cycle')
    seen.add(row.cycleId)
    cycles++
  }
  prev=now
}
assert.ok(prev-start>=21600000 && cycles>=37,'Need six hours and 37 completed cycles for this project')
console.log(cycles,'cycles over',((prev-start)/3600000).toFixed(2),'hours. Check errors and evidence manually. Timing cannot prove autonomy.')
