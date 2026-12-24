const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'chore-rota',
  run: async (page, downloadFile) => {
    await page.locator('#add').click();
    await page.locator('#slot').selectOption('Midday');
    await page.locator('#add').click();
    assert.equal(await page.locator('#summary').textContent(), '1/3 SLOTS');
    await page.locator('#member').selectOption('Robin');
    await page.locator('#add').click();
    assert.equal(await page.locator('#summary').textContent(), '2/3 SLOTS');
  }
};
