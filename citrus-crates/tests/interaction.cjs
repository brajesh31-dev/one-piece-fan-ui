const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"citrus-crates",run:async(page,downloadFile)=>{assert.equal(await page.locator('#summary').textContent(),'3 CRATES · 1 FREE SLOTS');await page.locator('#tokens').fill('12');assert.equal(await page.locator('#summary').textContent(),'2 CRATES · 0 FREE SLOTS');}};
