const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'galley-tickets',
  run: async (page, downloadFile) => {
    await page.locator('#add').click();
    await page.locator('#dish').selectOption('Fruit');
    await page.locator('#first').check();
    await page.locator('#add').click();
    assert.match(await page.locator('#tickets .card').first().textContent(), /Fruit/);
    await page.locator('#serve').click();
    await page.locator('#undo').click();
    assert.match(await page.locator('#tickets .card').first().textContent(), /Fruit/);
  }
};
