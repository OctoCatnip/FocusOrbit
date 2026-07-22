import { test, expect } from '@playwright/test';

test.describe('FocusOrbit Claymorphic App Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('should handle adding new tasks and moving them via clay button triggers', async ({ page }) => {
    const input = page.getByPlaceholder('Enter new task');
    const submitBtn = page.getByRole('button', { name: 'Add' });

    await input.fill('Write complete user story definitions');
    await submitBtn.click();

    // INFO: Finds the specific "TODO" column box by targeting a <div> that contains an <h3> or <h1> heading named "todo"
    const todoColumn = page
      .locator('div')
      .filter({ has: page.getByRole('heading', { name: 'todo', exact: true }) })
      .first();

    // INFO: Asserts (checks) that the newly created task card text is actually visible inside the TODO column
    await expect(todoColumn.getByText('Write complete user story definitions').first()).toBeVisible();
    
    // INFO: Finds and clicks the arrow move button ('➔') inside that TODO column to shift the task to PROGRESS
    await todoColumn.getByRole('button', { name: '➔' }).first().click();
    
    // INFO: Finds the specific "PROGRESS" column box by targeting a <div> that contains a heading named "progress"
    const progressColumn = page
      .locator('div')
      .filter({ has: page.getByRole('heading', { name: 'progress', exact: true }) })
      .first();

    // INFO: Asserts (checks) that the task card successfully moved and is now visible inside the PROGRESS column!
    await expect(progressColumn.getByText('Write complete user story definitions').first()).toBeVisible();

    await progressColumn.getByRole('button', {name: '➔'}).first().click();

    const doneTask = page
    .locator('div')
    .filter({has: page.getByRole('heading', {name: 'done', exact: true})})
    .first();

    await expect(doneTask.getByText('Write complete user story definitions').first()).toBeVisible();
  });
});