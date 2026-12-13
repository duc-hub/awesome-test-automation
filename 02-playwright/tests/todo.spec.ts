import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.describe('TodoMVC', () => {
  let todo: TodoPage;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test('adds new todos', async () => {
    await todo.add('Write tests', 'Run tests');

    await expect(todo.items).toHaveText(['Write tests', 'Run tests']);
    await expect(todo.counter).toHaveText('2 items left');
  });

  test('completes a todo', async () => {
    await todo.add('Write tests', 'Run tests');
    await todo.complete('Write tests');

    await expect(todo.item('Write tests')).toHaveClass(/completed/);
    await expect(todo.counter).toHaveText('1 item left');
  });

  test('filters active and completed todos', async () => {
    await todo.add('Write tests', 'Run tests', 'Ship it');
    await todo.complete('Run tests');

    await todo.filter('Active');
    await expect(todo.items).toHaveText(['Write tests', 'Ship it']);

    await todo.filter('Completed');
    await expect(todo.items).toHaveText(['Run tests']);
  });

  test('deletes a todo', async () => {
    await todo.add('Write tests', 'Run tests');
    await todo.remove('Write tests');

    await expect(todo.items).toHaveText(['Run tests']);
  });

  test('clears completed todos', async () => {
    await todo.add('Write tests', 'Run tests');
    await todo.complete('Write tests');
    await todo.clearCompleted.click();

    await expect(todo.items).toHaveText(['Run tests']);
    await expect(todo.clearCompleted).toBeHidden();
  });
});
