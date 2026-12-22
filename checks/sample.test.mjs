import {test} from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
for (const [args,output] of [
  ['--score 35 --outOf 60','23.33'],['--score 42 --outOf 50 --target 40','33.60'],
  ['--score 25 --outOf 50','20.00'],['--score 0 --outOf 50','0.00'],
  ['--score 61 --outOf 60',null],['--score 42 --total 50',null],
  ['--score 0 --outOf 0',null],['--score x --outOf 50',null]
]) test(args,()=>{
  const r=spawnSync(process.execPath,['sample/scale.mjs',...args.split(' ')],{encoding:'utf8',cwd:new URL('..',import.meta.url)})
  assert.equal(r.status,output===null?2:0)
  assert.equal(r.stdout.trim(),output??'')
})
