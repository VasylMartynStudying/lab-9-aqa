import { test, expect } from '../fixtures/internet';

test.describe('Таблиця даних', () => {
  test('таблиця містить очікувану кількість рядків', async ({ tablesPage }) => {
    await expect(tablesPage.first.rows).toHaveCount(4);
  });

  test('пошук рядка за вмістом комірки', async ({ tablesPage }) => {
    await expect(tablesPage.first.cell('Conway', 'email')).toHaveText('tconway@earthlink.net');
    await expect(tablesPage.first.cell('Conway', 'due')).toHaveText('$50.00');
  });

  test('сортування за прізвищем упорядковує стовпець', async ({ tablesPage }) => {
    // values() не чекає, тому спершу дочікуємось рядків
    await expect(tablesPage.first.rows).toHaveCount(4);
    await tablesPage.first.sortBy('lastName');
    const names = await tablesPage.first.values('lastName');
    expect(names).toEqual([...names].sort());
  });

  test('сума значень стовпця відповідає очікуваній', async ({ tablesPage }) => {
    await expect(tablesPage.first.rows).toHaveCount(4);
    const amounts = await tablesPage.first.values('due');
    const total = amounts
      .map((t) => Number(t.replace('$', '')))
      .reduce((sum, n) => sum + n, 0);
    expect(total).toBeCloseTo(251.0, 2);
  });
});
