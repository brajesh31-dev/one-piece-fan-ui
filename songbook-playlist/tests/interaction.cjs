const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"songbook-playlist",run:async(page,downloadFile)=>{await page.locator('#song').selectOption('Harbor Waltz');await page.locator('#move').click();assert.match(await page.locator('#songs .card').first().textContent(),/Harbor Waltz/);assert.equal(JSON.parse(await downloadFile('Export list','songbook.json'))[0],'Harbor Waltz');}};
