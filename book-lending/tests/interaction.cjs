const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"book-lending",run:async(page,downloadFile)=>{await page.locator('#lend').click();await page.locator('#lend').click();assert.equal(await page.locator('#summary').textContent(),'2 AVAILABLE');await page.getByRole('button',{name:'Return Island poems'}).click();assert.equal(await page.locator('#summary').textContent(),'3 AVAILABLE');}};
