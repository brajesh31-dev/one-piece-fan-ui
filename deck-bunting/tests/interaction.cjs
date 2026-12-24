const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"deck-bunting",run:async(page,downloadFile)=>{await page.locator('#count').fill('9');assert.equal(await page.locator('#bunting polygon').count(),9);await page.locator('#first').fill('#ffcc00');assert.equal(await page.locator('#bunting polygon').first().getAttribute('fill'),'#ffcc00');}};
