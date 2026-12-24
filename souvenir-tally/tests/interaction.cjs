const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"souvenir-tally",run:async(page,downloadFile)=>{await page.locator('#item').selectOption('Cloth pennant');assert.equal(await page.locator('#remove').isDisabled(),true);await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'4 SOUVENIRS');}};
