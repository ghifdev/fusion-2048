const { test, expect } = require('@playwright/test');

// Opens test mode on the board "Helium": helium-3 at 0 and 1, so a swipe left fuses them
let errors;
test.beforeEach(async ({ page }) => {
  errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('?test'); await page.locator('#test').getByRole('button', { name:'Helium', exact:true }).click();
});
test.afterEach(() => expect(errors).toEqual([]));
const spot = (page, c) => page.evaluate(c => { const r = document.getElementById('cells').getBoundingClientRect(), q = r.width / 4; return { x:r.left + (c % 4 + .5) * q, y:r.top + ((c >> 2) + .5) * q, q }; }, c);
const moves = page => page.evaluate(() => JSON.parse(localStorage['fusion2048.test']).s.moves);
const START = 250; // the moves a test board starts with
const picked = async page => { await expect(page.locator('.pick')).toHaveCount(1); expect(await moves(page)).toBe(START); };
const swiped = async page => { await expect.poll(() => moves(page)).toBe(START + 1); await expect(page.locator('.pick')).toHaveCount(0); };
const drag = async (page, dx, dy) => { const { x, y } = await spot(page, 1); await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + dx, y + dy, { steps:6 }); await page.mouse.up(); };

test.describe('mouse', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name === 'phone'));
  test('a still click selects', async ({ page }) => { await drag(page, 0, 0); await picked(page); });
  for (const part of [.2, .35]) test(`a click that drifts ${part} of a tile still selects`, async ({ page }) => { const { q } = await spot(page, 1); await drag(page, -q * part, 0); await picked(page); });
  test('a drag swipes', async ({ page }) => { const { q } = await spot(page, 1); await drag(page, -q * .7, 0); await swiped(page); });
  test('clicking again deselects', async ({ page }) => { await drag(page, 0, 0); await picked(page); await drag(page, 0, 0); await expect(page.locator('.pick')).toHaveCount(0); });
  test('moving the mouse after a missed release does nothing', async ({ page }) => {
    const { x, y } = await spot(page, 1);
    await page.evaluate(([x, y]) => document.getElementById('cells').dispatchEvent(new PointerEvent('pointerdown', { bubbles:true, clientX:x, clientY:y, button:0, buttons:1, isPrimary:true, pointerType:'mouse', pointerId:1 })), [x, y]);
    await page.mouse.move(x - 150, y, { steps:6 }); expect(await moves(page)).toBe(START);
    await page.mouse.move(x, y); await drag(page, 0, 0); await picked(page);
  });
  test('the right button does nothing', async ({ page }) => { const { x, y } = await spot(page, 1); await page.mouse.click(x, y, { button:'right' }); await page.mouse.move(x - 150, y, { steps:6 }); expect(await moves(page)).toBe(START); await expect(page.locator('.pick')).toHaveCount(0); });
  test('the cursor is a finger on atoms and an arrow on empty squares', async ({ page }) => {
    const cursor = async c => { const { x, y } = await spot(page, c); return page.evaluate(([x, y]) => getComputedStyle(document.elementFromPoint(x, y)).cursor, [x, y]); };
    expect(await cursor(1)).toBe('pointer'); expect(await cursor(6)).toBe('auto');
  });
  test('arrow keys swipe', async ({ page }) => { await page.keyboard.press('ArrowLeft'); await swiped(page); });
  test('nothing scrolls sideways and the board fits', async ({ page }) => {
    const r = await page.evaluate(() => { const b = document.getElementById('board').getBoundingClientRect(); return { over:document.documentElement.scrollWidth - innerWidth, top:b.top, below:innerHeight - b.bottom }; });
    expect(r.over).toBeLessThanOrEqual(0); expect(r.top).toBeGreaterThanOrEqual(0); expect(r.below).toBeGreaterThanOrEqual(0);
  });
});

test.describe('touch', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'phone'));
  test('a tap selects', async ({ page }) => { const { x, y } = await spot(page, 1); await page.touchscreen.tap(x, y); await picked(page); });
  test('a short swipe moves', async ({ page }) => {
    const { x, y } = await spot(page, 1), cdp = await page.context().newCDPSession(page), send = (type, dx) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints:type === 'touchEnd' ? [] : [{ x:x + dx, y }] });
    await send('touchStart', 0); for (const d of [-10, -20, -32]) await send('touchMove', d); await send('touchEnd'); await swiped(page);
  });
});

test('a star that makes the board asks for a name, and only OK closes it', async ({ page }) => {
  await page.evaluate(() => { Math.random = () => .5; }); // a fixed seed. Otherwise 1 time in 10 a helium lands last, and the star can go on
  await page.evaluate(() => [...document.querySelectorAll('#test button')].find(b => b.textContent === 'Fizzle').click()); await page.keyboard.press('ArrowLeft');
  const ask = page.locator('#ask'); await expect(ask).toBeVisible(); await page.keyboard.press('Escape'); await expect(ask).toBeVisible();
  await page.waitForTimeout(600); await page.locator('#name').fill('Ada'); await page.locator('#askB').click(); await expect(ask).toBeHidden();
});
