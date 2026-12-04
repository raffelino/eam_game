import { expect, test, type Page } from '@playwright/test';
import { modules } from '../src/content';
import type { Task } from '../src/types';

/** Beantwortet die angezeigte Aufgabe richtig – über die sichtbare UI, nicht über Interna. */
async function answerCorrectly(page: Page, task: Task) {
  switch (task.type) {
    case 'single':
      await page.getByRole('radio', { name: task.options.find((o) => o.id === task.correct)!.text, exact: true }).check();
      break;
    case 'multi':
      for (const id of task.correct) await page.getByRole('checkbox', { name: task.options.find((o) => o.id === id)!.text, exact: true }).check();
      break;
    case 'match':
      for (const p of task.pairs) await page.getByLabel(p.term, { exact: true }).selectOption({ label: p.definition });
      break;
    case 'sort':
      for (const item of task.items) {
        const group = page.getByRole('group', { name: item.text, exact: true });
        await group.getByText(task.categories.find((c) => c.id === item.category)!.text, { exact: true }).click();
      }
      break;
    case 'order':
      // Auswahl-Sortierung: jedes Element von unten an seine Zielposition schieben.
      for (let target = 0; target < task.items.length; target++) {
        const text = task.items[target].text;
        const texts = await page.locator('.order-text').allInnerTexts();
        let pos = texts.findIndex((t) => t.trim() === text);
        while (pos > target) {
          await page.getByRole('button', { name: `„${text}“ nach oben` }).click();
          pos--;
        }
      }
      break;
  }
}

/** Direkt eine Route öffnen – mit Reload, damit die App den gesetzten Speicher frisch liest. */
async function open(page: Page, hash: string) {
  await page.goto(hash);
  await page.reload();
}

const seed = (page: Page, units: Record<string, { stars: number }>) =>
  page.evaluate((u) => localStorage.setItem('kartograf.progress', JSON.stringify({ version: 1, xp: 0, units: u, streak: 0, lastDay: null })), units);

const promptOf = (page: Page) => page.locator('h1.prompt').innerText();

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('Startseite zeigt alle Module als Route', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Enterprise Architecture lernen');
  for (const m of modules) await expect(page.getByRole('link', { name: new RegExp(m.title) })).toBeVisible();
  await expect(page.getByText('Praktikant:in')).toBeVisible();
});

test('erste Lektion komplett richtig spielen: 3 Sterne, XP, nächste Lektion frei', async ({ page }) => {
  const m = modules[0];
  const lesson = m.lessons[0];
  await page.getByRole('link', { name: new RegExp(m.title) }).click();
  await expect(page.getByText('Nach der vorigen Lektion')).toHaveCount(m.lessons.length - 1);
  await page.getByRole('link', { name: new RegExp(lesson.title) }).click();

  for (const task of lesson.tasks) {
    await expect(page.locator('h1.prompt')).toHaveText(task.prompt);
    await answerCorrectly(page, task);
    await page.getByRole('button', { name: 'Prüfen' }).click();
    await expect(page.getByText('✓ Richtig!')).toBeVisible();
    await page.getByRole('button', { name: /Weiter|Auswertung/ }).click();
  }

  await expect(page.getByRole('heading', { name: 'Geschafft!' })).toBeVisible();
  await expect(page.getByLabel('3 von 3 Sternen')).toBeVisible();
  const xp = lesson.tasks.length * 10;
  await expect(page.getByText(`+${xp} XP`)).toBeVisible();

  await page.getByRole('link', { name: 'Weiter' }).click();
  await expect(page.getByRole('link', { name: new RegExp(m.lessons[1].title) })).toBeVisible();

  // Fortschritt überlebt einen Reload
  await page.goto('/');
  await expect(page.locator('.stats')).toContainText(String(xp));
  await expect(page.locator('.stats')).toContainText('1 Tag');
});

test('falsche Antwort: Feedback mit Erklärung, Aufgabe kommt als Wiederholung zurück', async ({ page }) => {
  const lesson = modules[0].lessons[0];
  await open(page, `/#/einheit/${lesson.id}`);
  const first = lesson.tasks[0];
  // Absichtlich falsch: bei Einfachauswahl eine falsche Option, sonst die Startantwort/erste Wahl.
  if (first.type !== 'single') test.skip(true, 'erste Aufgabe ist keine Einfachauswahl');
  else await page.getByRole('radio', { name: first.options.find((o) => o.id !== first.correct)!.text, exact: true }).check();
  await page.getByRole('button', { name: 'Prüfen' }).click();
  await expect(page.getByText('✗ Leider falsch')).toBeVisible();
  await expect(page.getByText(first.explanation)).toBeVisible();
  await expect(page.getByText('Diese Aufgabe kommt am Ende noch einmal.')).toBeVisible();
  await page.getByRole('button', { name: 'Weiter' }).click();

  for (const task of lesson.tasks.slice(1)) {
    await expect(page.locator('h1.prompt')).toHaveText(task.prompt);
    await answerCorrectly(page, task);
    await page.getByRole('button', { name: 'Prüfen' }).click();
    await page.getByRole('button', { name: 'Weiter' }).click();
  }
  await expect(page.getByText('↻ Wiederholung')).toBeVisible();
  expect(await promptOf(page)).toBe(first.prompt);
});

test('gesperrte Einheiten sind per Direktlink nicht spielbar', async ({ page }) => {
  const m = modules[0];
  await open(page, `/#/einheit/${m.case.id}`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(m.title);
});

test('Praxisfall zeigt zuerst das Briefing', async ({ page }) => {
  const m = modules[0];
  const passed = Object.fromEntries(m.lessons.map((l) => [l.id, { stars: 1 }]));
  await seed(page, passed);
  await open(page, `/#/einheit/${m.case.id}`);
  await expect(page.getByText(m.case.briefing!)).toBeVisible();
  await page.getByRole('button', { name: 'Fall starten' }).click();
  await expect(page.locator('h1.prompt')).toHaveText(m.case.tasks[0].prompt);
});

test('alle Aufgabentypen sind ohne horizontales Scrollen bedienbar', async ({ page }) => {
  // Alles freischalten und je Aufgabentyp die erste passende Aufgabe ansehen
  const units = Object.fromEntries(modules.flatMap((m) => [...m.lessons, m.case]).map((u) => [u.id, { stars: 1 }]));
  await seed(page, units);
  const seen = new Set<string>();
  for (const m of modules)
    for (const u of m.lessons) {
      const t = u.tasks[0];
      if (seen.has(t.type)) continue;
      seen.add(t.type);
      await open(page, `/#/einheit/${u.id}`);
      await expect(page.locator('h1.prompt')).toHaveText(t.prompt);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `Typ ${t.type} in ${u.id}`).toBeLessThanOrEqual(0);
    }
});

test('Browser-Zurück und Adresszeile funktionieren', async ({ page }) => {
  await page.getByRole('link', { name: new RegExp(modules[1].title) }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(modules[1].title);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Enterprise Architecture lernen');
  await page.goto(`/#/modul/${modules[2].id}`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(modules[2].title);
});
