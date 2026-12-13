const { chromium } = require('/Users/gruponovuslex/AndroidStudioProjects/MyApplication/web_project/stack/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({
    executablePath: '/Users/gruponovuslex/Library/Caches/ms-playwright/chromium-1259/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
    headless: true
  });
  const page = await browser.newPage();

  page.on('console', msg => {
    console.log(`[CONSOLE ${msg.type()}]`, msg.text());
  });

  page.on('pageerror', err => {
    console.error('[PAGE ERROR]', err.message, err.stack);
  });

  page.on('response', resp => {
    if (resp.status() >= 400) {
      console.error(`[HTTP ERROR ${resp.status()}]`, resp.url());
    }
  });

  console.log('1. Navigating to http://localhost:3000 ...');
  try {
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    console.log('2. Testing scrolling...');
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(500);

    await page.evaluate(() => window.scrollTo(0, 2500));
    await page.waitForTimeout(500);

    await page.evaluate(() => window.scrollTo(0, 4500));
    await page.waitForTimeout(500);

    console.log('3. Testing Search Input...');
    const searchInput = await page.$('input[placeholder*="Buscar"]');
    if (searchInput) {
      await searchInput.type('Flutter');
      await page.waitForTimeout(500);
      await searchInput.fill('');
      await page.waitForTimeout(500);
    }

    console.log('4. Testing Category Filters...');
    const filterButtons = await page.$$('button[data-cursor-text="FILTRAR"]');
    console.log(`Found ${filterButtons.length} filter buttons.`);
    for (const btn of filterButtons) {
      await btn.click();
      await page.waitForTimeout(300);
    }

    console.log('5. Testing Portfolio 3D Card Click & Modal...');
    const card = await page.$('div.portfolio-card-item');
    if (card) {
      await card.click();
      await page.waitForTimeout(800);

      // Close modal
      const closeBtn = await page.$('button:has(svg)');
      if (closeBtn) {
        await closeBtn.click();
        await page.waitForTimeout(500);
      }
    }

    console.log('Tests completed successfully.');
  } catch (e) {
    console.error('Execution error:', e);
  } finally {
    await browser.close();
  }
})();
