const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"nautical-memory",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Card 1',exact:true}).press('Enter');await page.getByRole('button',{name:'Card 6',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1/4 PAIRS · 1 MOVES');await page.locator('#restart').click();assert.equal(await page.locator('#summary').textContent(),'0/4 PAIRS · 0 MOVES');}};
