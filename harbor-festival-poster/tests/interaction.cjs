const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"harbor-festival-poster",run:async(page,downloadFile)=>{await page.locator('#title').fill('Lantern Night');await page.locator('#theme').selectOption('Night');assert.equal(await page.locator('#title-out').textContent(),'Lantern Night');assert.equal(await page.locator('#poster').getAttribute('data-theme'),'Night');}};
