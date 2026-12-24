const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"recipe-card-tokens",run:async(page,downloadFile)=>{assert.equal(await page.locator('#summary').textContent(),'10 STICKERS');await page.locator('#sets').fill('3');assert.equal(await page.locator('#summary').textContent(),'15 STICKERS');await page.locator('#sets').fill('0');assert.equal(await page.locator('#summary').textContent(),'INVALID');}};
