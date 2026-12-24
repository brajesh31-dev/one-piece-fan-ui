const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"tea-tray",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tray slot 2 empty'}).press('Enter');assert.equal(await page.locator('#summary').textContent(),'3/6 CUPS');await page.locator('#cup').selectOption('');await page.getByRole('button',{name:'Tray slot 1 blue'}).click();assert.equal(await page.locator('#summary').textContent(),'2/6 CUPS');}};
