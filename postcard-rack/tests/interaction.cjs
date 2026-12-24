const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"postcard-rack",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Save Blue Harbor'}).click();await page.locator('#scene').selectOption('Harbor');await page.locator('#favorites').check();assert.equal(await page.locator('#summary').textContent(),'1 POSTCARDS');await page.getByRole('button',{name:'Unsave Blue Harbor'}).click();assert.equal(await page.locator('#summary').textContent(),'0 POSTCARDS');}};
