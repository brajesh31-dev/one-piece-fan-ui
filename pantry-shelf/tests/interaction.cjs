const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"pantry-shelf",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'2 LABELLED ITEMS');await page.getByRole('button',{name:'Remove Tea'}).click();assert.equal(await page.locator('#summary').textContent(),'0 LABELLED ITEMS');}};
