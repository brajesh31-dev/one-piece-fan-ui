const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"souvenir-islands",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Meadow'}).press('Enter');assert.equal(await page.locator('#summary').textContent(),'1/4 COLLECTED');assert.equal(await page.locator('#chart ellipse').first().getAttribute('fill'),'#dca53e');await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0/4 COLLECTED');}};
