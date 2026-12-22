import {defineHarness} from '@future-agi/omega-sdk'
const harness=await defineHarness({name:'firstlight-probe',rootDir:'.omega/probe',sandbox:'local'}).start()
try {
  const {receipt}=await harness.runGovernedCommand({
    command:process.execPath,args:['--test',process.cwd()+'/checks/sample.test.mjs'],label:'scale-tests'
  })
  console.log('Omega command receipt:',receipt.status)
  if(receipt.status!=='passed') process.exitCode=1
} finally {await harness.stop()}
