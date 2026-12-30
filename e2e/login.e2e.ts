import { expect, test, type Page } from 'playwright/test';

const password = 'segredo1';
const form = (page: Page) => page.locator('form');
const submit = (page: Page) => page.locator('[type=submit]');
const email = (page: Page) => page.locator('#email');
const secret = (page: Page) => page.locator('#password');
const errors = (page: Page) => page.locator('[id$=-error]');

async function fill(page: Page) {
  await email(page).fill('caio@exemplo.com');
  await secret(page).fill(password);
}

/** Counts the simulated requests by their 900 ms timer: two that overlap would look like one in the form's phase. */
async function countSends(page: Page) {
  await form(page).evaluate((element) => {
    element.dataset.sends = '0';
    const original = window.setTimeout;
    window.setTimeout = ((handler: TimerHandler, delay?: number) => {
      if (delay === 900)
        element.dataset.sends = String(Number(element.dataset.sends) + 1);
      return original(handler, delay);
    }) as typeof window.setTimeout;
  });
}

test.beforeEach(async ({ page }) => {
  await page.goto('/login', { waitUntil: 'networkidle' });
});

test('LOGIN-02 asks for both fields and sends nothing when they are empty', async ({
  page,
}) => {
  await countSends(page);
  await submit(page).click();
  await expect(errors(page)).toHaveText([
    'Informe o e-mail.',
    'Informe a senha.',
  ]);
  await expect(form(page)).toHaveAttribute('data-sends', '0');
});

test('LOGIN-03 rejects a malformed e-mail and sends nothing', async ({
  page,
}) => {
  await countSends(page);
  await fill(page);
  await email(page).fill('caio');
  await submit(page).click();
  await expect(errors(page)).toHaveText(['E-mail inválido.']);
  await expect(page.locator('#email-error')).toBeVisible();
  await expect(form(page)).toHaveAttribute('data-sends', '0');
});

test('LOGIN-04 moves the focus to the first invalid field', async ({
  page,
}) => {
  await submit(page).click();
  await expect(email(page)).toBeFocused();
  await email(page).fill('caio@exemplo.com');
  await submit(page).click();
  await expect(secret(page)).toBeFocused();
});

test('LOGIN-05 removes only the error of the field being edited', async ({
  page,
}) => {
  await submit(page).click();
  await expect(errors(page)).toHaveCount(2);
  await secret(page).fill(password);
  await expect(errors(page)).toHaveText(['Informe o e-mail.']);
  await email(page).fill('c');
  await expect(errors(page)).toHaveCount(0);
});

test('LOGIN-06 shows nothing under the fields after a request', async ({
  page,
}) => {
  await fill(page);
  await submit(page).click();
  await expect(form(page)).toHaveAttribute('data-phase', 'confirmed');
  await expect(errors(page)).toHaveCount(0);
});

test('LOGIN-07 sends once and locks everything else while sending', async ({
  page,
}) => {
  await countSends(page);
  await fill(page);
  const whileSending = await submit(page).evaluate(async (button) => {
    const press = () => (button as HTMLButtonElement).click();
    press();
    press();
    await new Promise((resolve) => setTimeout(resolve, 300));
    press();
    return {
      phase: button.closest('form')?.dataset.phase,
      label: button.querySelector('[role=status]')?.textContent,
      unlocked: [
        ...document.querySelectorAll('main :is(a, button, input)'),
      ].filter((control) => control !== button && !control.closest('[inert]'))
        .length,
    };
  });
  expect(whileSending).toEqual({
    phase: 'sending',
    label: 'Entrando',
    unlocked: 0,
  });
  await expect(form(page)).toHaveAttribute('data-phase', 'confirmed');
  // Longer than one simulated request: a second one would have started by now.
  await page.waitForTimeout(1200);
  await expect(form(page)).toHaveAttribute('data-sends', '1');
});

for (const reducedMotion of ['reduce', 'no-preference'] as const) {
  test(`LOGIN-08 confirms and announces the login (motion: ${reducedMotion})`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await fill(page);
    await secret(page).press('Enter');
    await expect(form(page)).toHaveAttribute('data-phase', 'confirmed');
    await expect(submit(page).getByRole('status')).toHaveText(
      'Login confirmado',
    );
  });
}

test('LOGIN-09 shows and hides the password', async ({ page }) => {
  const eye = page.locator('[aria-controls=password]');
  await expect(eye).toHaveAccessibleName('Mostrar');
  await expect(secret(page)).toHaveAttribute('type', 'password');
  await eye.click();
  await expect(eye).toHaveAccessibleName('Ocultar');
  await expect(secret(page)).toHaveAttribute('type', 'text');
  await eye.click();
  await expect(eye).toHaveAccessibleName('Mostrar');
  await expect(secret(page)).toHaveAttribute('type', 'password');
});

test('LOGIN-10 keeps the password out of the URL, the console and the storage', async ({
  page,
}) => {
  const seen: string[] = [];
  page.on('console', (message) => seen.push(message.text()));
  page.on('pageerror', (error) => seen.push(error.message));
  page.on('framenavigated', (frame) => seen.push(frame.url()));
  await fill(page);
  await submit(page).click();
  await expect(form(page)).toHaveAttribute('data-phase', 'confirmed');
  seen.push(
    page.url(),
    JSON.stringify(await page.context().storageState({ indexedDB: true })),
    await page.evaluate(() => JSON.stringify(sessionStorage)),
  );
  expect(seen.join('\n')).not.toContain(password);
});

test('LOGIN-10 keeps the password out of the URL before the script loads', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${baseURL}/login`);
  await fill(page);
  const [request] = await Promise.all([
    page.waitForRequest((sent) => sent.isNavigationRequest()),
    submit(page).click(),
  ]);
  expect(request.method()).toBe('POST');
  expect(request.url()).not.toContain(password);
  await context.close();
});

test('LOGIN-11 stands still when the system asks for less motion', async ({
  page,
}) => {
  const moves = async () => {
    const before = await page.screenshot();
    await page.waitForTimeout(700);
    return !before.equals(await page.screenshot());
  };
  // The glass and the pictures settle first.
  await expect.poll(moves, { timeout: 15_000 }).toBe(false);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  expect(await moves()).toBe(true);
});

test('LOGIN-12 links to recovery, new account and home', async ({ page }) => {
  for (const [name, href] of [
    ['Recuperar senha.', '/recover_password'],
    ['Não possui conta? Registre-se.', '/register_account'],
    ['Voltar para Home.', '/home'],
  ])
    await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute(
      'href',
      href,
    );
});
