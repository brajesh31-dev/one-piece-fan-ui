const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"photo-journal",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#search').fill('garden');assert.equal(await page.locator('#summary').textContent(),'0/1 ENTRIES');assert.equal(JSON.parse(await downloadFile('Export journal','photo-journal.json'))[0].caption,'Market postcards');}};
