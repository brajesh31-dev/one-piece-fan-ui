const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'island-postcard-album',
  run: async (page, downloadFile) => {
    await page.getByRole('button', { name: 'Select Lantern Festival' }).press('Enter');
    assert.equal(
      await page.evaluate(() => document.activeElement.getAttribute('aria-label')),
      'Select Lantern Festival'
    );
    await page.locator('#position').selectOption('0');
    await page.locator('#move').click();
    assert.match(await page.locator('#album .print').first().textContent(), /Lantern Festival/);
    await page.locator('#caption').fill('Golden lanterns');
    await page.locator('#save-caption').click();
    await page.locator('#bookmark-name').fill('Festival journal');
    await page.locator('#bookmark').click();
    await page.locator('#layout').selectOption('strip');
    await page.locator('#bookmark-name').fill('Strip copy');
    await page.locator('#bookmark').click();
    assert.equal(await page.locator('#bookmarks option').count(), 2);
    await page.locator('#bookmarks').selectOption('Festival journal');
    await page.locator('#restore').click();
    assert.equal(await page.locator('#album').getAttribute('data-layout'), 'grid');
    await page.locator('#undo').click();
    assert.equal(await page.locator('#album').getAttribute('data-layout'), 'strip');
    assert.match(await page.locator('#album .print').first().textContent(), /Golden lanterns/);
  }
};
