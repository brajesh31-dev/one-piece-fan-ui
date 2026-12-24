const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"island-index",run:async(page,downloadFile)=>{await page.locator('#sort').selectOption('count');assert.match(await page.locator('#index .card').first().textContent(),/Orange Orchard/);await page.locator('#search').fill('snow');assert.equal(await page.locator('#summary').textContent(),'1 ISLANDS');}};
