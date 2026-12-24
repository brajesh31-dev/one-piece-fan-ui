const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'crew-roles',
  run: async (page, downloadFile) => {
    await page.locator('#assign').click();
    await page.locator('#member').selectOption('Nami');
    await page.locator('#assign').click();
    assert.equal(await page.locator('#summary').textContent(), '1 ASSIGNED');
    await page.locator('#role').selectOption('Songbook keeper');
    await page.locator('#assign').click();
    assert.equal(await page.locator('#summary').textContent(), '2 ASSIGNED');
  }
};
