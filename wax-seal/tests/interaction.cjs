const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"wax-seal",run:async(page,downloadFile)=>{await page.locator('#shape').selectOption('Square');assert.equal(await page.locator('#seal rect').count(),1);await page.locator('#mono').fill('ABC');assert.equal(await page.locator('#seal text').textContent(),'ABC');}};
