const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"galley-menu",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Citrus plate'}).click();await page.getByRole('button',{name:'Tea tray'}).click();assert.equal(await page.locator('#summary').textContent(),'2 MENU CARDS');assert.deepEqual(JSON.parse(await downloadFile('Export menu','galley-menu.json')),['Citrus plate','Tea tray']);}};
