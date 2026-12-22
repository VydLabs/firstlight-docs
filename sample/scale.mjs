import {parseArgs} from 'node:util'
try {
  const {values} = parseArgs({options:{
    score:{type:'string'}, outOf:{type:'string'}, target:{type:'string',default:'40'}
  }})
  const nums = [values.score,values.outOf,values.target].map(v =>
    /^\d+(\.\d+)?$/.test(v) ? Number(v) : NaN)
  const [score,total,target] = nums
  if (!nums.every(Number.isFinite) || total <= 0 || target <= 0 || score > total) {
    throw new Error('Invalid score or scale')
  }
  console.log((score / total * target).toFixed(2))
} catch {
  console.error('Usage: node sample/scale.mjs --score N --outOf N [--target N]')
  process.exitCode = 2
}
