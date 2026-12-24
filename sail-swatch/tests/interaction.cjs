const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"sail-swatch",run:async(page,downloadFile)=>{await page.locator('#motif').selectOption('Check');assert.equal(await page.locator('#summary').textContent(),'CHECK SWATCH');await page.locator('#a').fill('#ffcc00');assert.match(await page.locator('#fabric').getAttribute('style'),/255, 204, 0/);}};
