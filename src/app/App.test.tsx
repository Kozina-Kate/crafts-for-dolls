import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { usePlansStore } from '../store/usePlansStore';
import { App } from './App';

beforeEach(() => {
  localStorage.clear();
  usePlansStore.setState({ craftIds: [] });
});

test('сохраняет карточку, показывает подборку и удаляет из неё', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getAllByRole('button', { name: 'Буду делать' })[1]);
  expect(
    JSON.parse(localStorage.getItem('crafts-for-dolls-plans')!).state.craftIds,
  ).toEqual(['knitted-sweater']);
  await user.click(
    within(screen.getByRole('navigation')).getByRole('button', {
      name: 'Буду делать',
    }),
  );
  expect(
    screen.getByRole('heading', { name: 'Кофта для куклы 1:6' }),
  ).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Убрать из подборки' }));
  expect(screen.getByText(/Подборка пока пуста/)).toBeVisible();
});

test('восстанавливает подборку из localStorage', async () => {
  localStorage.setItem(
    'crafts-for-dolls-plans',
    JSON.stringify({ state: { craftIds: ['knitted-sweater'] }, version: 1 }),
  );
  await usePlansStore.persist.rehydrate();
  expect(usePlansStore.getState().craftIds).toEqual(['knitted-sweater']);
});

test('открывает черновик и закрывает диалог', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getAllByRole('button', { name: 'Подробнее' })[0]);
  expect(screen.getByRole('dialog')).toHaveTextContent('Кофта для куклы 1:6');
  await user.click(screen.getByRole('button', { name: 'Закрыть' }));
  await waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  );
});

test('переключает разделы статей и полезных ссылок', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Статьи' }));
  expect(
    screen.getByRole('heading', { name: 'Статьи про кукол' }),
  ).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Полезные ссылки' }));
  expect(screen.getByText(/Подборка готовится/)).toBeVisible();
});
