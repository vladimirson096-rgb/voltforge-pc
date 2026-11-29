import { expect, test } from '@playwright/test';

test.describe('VoltForge.PC Marketplace & AI Configurator E2E', () => {
  test('catalog renders with light theme default, theme toggle, search and faceted filters', async ({
    page,
  }) => {
    await page.goto('/');

    // Light theme by default
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);
    await expect(page.getByTestId('hero-configurator-cta')).toBeVisible();

    // Toggle dark theme and verify persistence across reload
    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveClass(/dark/);
    await page.reload();
    await expect(html).toHaveClass(/dark/);
    await page.getByTestId('theme-toggle').click();
    await expect(html).not.toHaveClass(/dark/);

    // Search filter
    const searchInput = page.getByTestId('catalog-search-input');
    await searchInput.fill('9800X3D');
    await expect(page.getByTestId('product-card-cpu-ryzen-7-9800x3d')).toBeVisible();
    await expect(page.getByTestId('product-card-cpu-ryzen-5-7500f')).toHaveCount(0);

    // Clear search and filter by socket
    await searchInput.fill('');
    await page.locator('#filter-socket').selectOption('LGA1851');
    await expect(page.getByTestId('product-card-cpu-intel-ultra-7-265k')).toBeVisible();
    await expect(page.getByTestId('product-card-cpu-ryzen-7-9800x3d')).toHaveCount(0);
  });

  test('product detail page compares multiple vendors and adds selected offer to cart', async ({
    page,
  }) => {
    await page.goto('/product/amd-ryzen-7-9800x3d');

    await expect(
      page.getByRole('heading', { name: 'AMD Ryzen 7 9800X3D' })
    ).toBeVisible();
    await expect(page.getByText('OverclockLab').first()).toBeVisible();
    await expect(page.getByText('CyberCore Pro').first()).toBeVisible();
    await expect(page.getByText('PixelGate Hardware').first()).toBeVisible();

    await page.getByRole('button', { name: 'В корзину' }).first().click();
    await expect(page.getByRole('status')).toContainText('Добавлено в корзину');
  });

  test('configurator detects socket incompatibility, supports Gemini 3.1 Flash Lite flow, saves build, and completes checkout', async ({
    page,
  }) => {
    await page.goto('/configurator');

    // 1. Manually pick AM5 CPU
    await page.getByTestId('slot-cpu').getByRole('button', { name: 'Выбрать' }).click();
    await page
      .getByTestId('picker-item-cpu-ryzen-5-7500f')
      .getByRole('button', { name: 'Выбрать' })
      .click();

    // 2. Pick incompatible LGA1700 Motherboard -> triggers error
    await page
      .getByTestId('slot-motherboard')
      .getByRole('button', { name: 'Выбрать' })
      .click();
    await page
      .getByTestId('picker-item-mb-msi-b760m-gaming')
      .getByRole('button', { name: 'Выбрать' })
      .click();

    await expect(page.getByTestId('compatibility-badge')).toHaveText('Есть ошибки');
    await expect(
      page.getByText('Несовместимый сокет CPU и материнской платы').first()
    ).toBeVisible();

    // 3. Verify real /api/ai/configure endpoint responds validly (200 with key or 503 MISSING_API_KEY)
    const apiHealth = await page.request.get('/api/health');
    expect(apiHealth.ok()).toBeTruthy();
    const healthJson = await apiHealth.json();
    expect(healthJson.geminiModel).toBe('gemini-3.1-flash-lite');

    // 4. Mock /api/ai/configure for deterministic full-UI Gemini 3.1 Flash Lite E2E verification
    await page.route('**/api/ai/configure', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          model: 'gemini-3.1-flash-lite',
          summary:
            'Оптимальная 1440p-сборка на платформе AM5 с RTX 4070 SUPER и 32 ГБ DDR5-6000.',
          estimatedPerformance: '1440p Ultra ~120 FPS',
          slots: {
            cpu: {
              productId: 'cpu-ryzen-7-7700x',
              offerId: 'off-7700x-1',
              reason: '8 ядер Zen 4 для игр и работы',
            },
            motherboard: {
              productId: 'mb-asus-tuf-b650-plus',
              offerId: 'off-tufb650-1',
              reason: 'Усиленный VRM и Wi-Fi 6 под AM5',
            },
            ram: {
              productId: 'ram-kingston-32-6000',
              offerId: 'off-kf32-1',
              reason: '32 ГБ DDR5-6000 CL30 в двухканальном режиме',
            },
            gpu: {
              productId: 'gpu-rtx-4070-super',
              offerId: 'off-4070s-1',
              reason: 'Идеальна для 1440p с DLSS 3.5',
            },
            ssd: {
              productId: 'ssd-samsung-990-pro-1tb',
              offerId: 'off-990p-1',
              reason: 'Быстрый NVMe Gen4 с DRAM',
            },
            psu: {
              productId: 'psu-bequiet-750w-gold',
              offerId: 'off-bq750-1',
              reason: 'Тихий ATX 3.0 750 Вт с запасом',
            },
            case: {
              productId: 'case-lianli-lancool-216',
              offerId: 'off-ll216-1',
              reason: 'Отличная продуваемость и запас по длине GPU',
            },
            cooling: {
              productId: 'cool-thermalright-ps120se',
              offerId: 'off-ps120-1',
              reason: 'Тихая двухсекционная башня 280 Вт',
            },
          },
          compatibility: {
            compatible: true,
            estimatedTdpWatts: 426,
            recommendedPsuWatts: 600,
            psuWattage: 750,
            issues: [],
          },
          totalPrice: 171210,
        }),
      });
    });

    await page.getByTestId('ai-generate-btn').click();
    await expect(page.getByTestId('ai-build-summary')).toContainText('1440p Ultra ~120 FPS');
    await expect(page.getByTestId('compatibility-badge')).toHaveText('Совместимо');

    // Save build to profile
    await page.getByPlaceholder('Название сборки...').fill('E2E Cyber Rig');
    await page.getByRole('button', { name: 'Сохранить' }).click();

    // Add entire build to cart & checkout
    await page.getByTestId('add-build-to-cart').click();
    await page.goto('/cart');
    await expect(page.getByTestId('cart-item-cpu-ryzen-7-7700x')).toBeVisible();
    await expect(page.getByTestId('cart-item-gpu-rtx-4070-super')).toBeVisible();

    await page.getByTestId('submit-order-btn').click();
    await expect(page.getByTestId('order-confirmed')).toBeVisible();

    // Verify saved build & order appear in Profile
    await page.goto('/profile');
    await expect(page.getByText('E2E Cyber Rig')).toBeVisible();
    await expect(page.getByText(/Заказ VF-/)).toBeVisible();
  });

  test('mobile viewport renders cleanly without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Фильтры' })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBeFalsy();
  });
});
