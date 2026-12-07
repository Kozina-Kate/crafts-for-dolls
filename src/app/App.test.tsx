import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useNavigate } from 'react-router';
import { usePlansStore } from '../store/usePlansStore';
import { App } from './App';

beforeEach(() => {
  localStorage.clear();
  usePlansStore.setState({ craftIds: [] });
});

function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

test('сохраняет карточку, показывает подборку и удаляет из неё', async () => {
  const user = userEvent.setup();
  renderApp();
  await user.click(screen.getAllByRole('button', { name: 'Буду делать' })[0]);
  expect(
    JSON.parse(localStorage.getItem('crafts-for-dolls-plans')!).state.craftIds,
  ).toEqual(['knitted-sweater']);
  await user.click(
    within(screen.getByRole('navigation')).getByRole('link', {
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
  renderApp('/plans');
  expect(
    screen.getByRole('heading', { name: 'Кофта для куклы 1:6' }),
  ).toBeVisible();
});

test('ссылка Подробнее открывает параметризованную страницу и позволяет сохранить материал', async () => {
  const user = userEvent.setup();
  renderApp();
  const link = screen.getByRole('link', {
    name: 'Подробнее: Кофта для куклы 1:6',
  });
  expect(link).toHaveAttribute('href', '/crafts/knitted-sweater');
  await user.click(link);
  expect(
    await screen.findByRole('heading', {
      level: 1,
      name: 'Кофта для куклы 1:6',
    }),
  ).toBeVisible();
  expect(screen.getByText(/Мастер-класс готовится/)).toBeVisible();
  expect(screen.getByLabelText('Текущий раздел')).toHaveTextContent(
    'Мастер-классы',
  );
  expect(
    within(screen.getByRole('navigation')).getByRole('link', {
      name: 'Мастер-классы',
    }),
  ).toHaveClass('selected-section');
  await user.click(screen.getByRole('button', { name: 'Буду делать' }));
  expect(usePlansStore.getState().craftIds).toEqual(['knitted-sweater']);
  await user.click(screen.getByRole('link', { name: 'Все мастер-классы' }));
  expect(screen.getByRole('searchbox')).toBeVisible();
});

test('открывает другой мастер-класс по прямому URL', async () => {
  renderApp('/crafts/saran-reroot');
  expect(
    await screen.findByRole('heading', {
      level: 1,
      name: 'Перепрошивка куклы сараном',
    }),
  ).toBeVisible();
});

test('переключает статьи и полезные ссылки, обновляя Context', async () => {
  const user = userEvent.setup();
  renderApp();
  await user.click(screen.getByRole('link', { name: 'Статьи' }));
  expect(
    await screen.findByRole('heading', { name: 'Статьи про кукол' }),
  ).toBeVisible();
  expect(screen.getByLabelText('Текущий раздел')).toHaveTextContent('Статьи');
  await user.click(screen.getByRole('link', { name: 'Полезные ссылки' }));
  expect(screen.getByText(/Подборка готовится/)).toBeVisible();
  expect(screen.getByLabelText('Текущий раздел')).toHaveTextContent(
    'Полезные ссылки',
  );
});

test.each([
  ['/missing', 'Страница не найдена'],
  ['/crafts/missing', 'Мастер-класс не найден'],
])('обрабатывает неизвестный адрес %s', async (path, title) => {
  renderApp(path);
  expect(
    await screen.findByRole('heading', { level: 1, name: title }),
  ).toBeVisible();
  expect(
    screen.getByRole('link', { name: 'Все мастер-классы' }),
  ).toHaveAttribute('href', '/');
});

function HistoryControls() {
  const navigate = useNavigate();
  return (
    <>
      <button onClick={() => navigate(-1)}>Назад</button>
      <button onClick={() => navigate(1)}>Вперёд</button>
    </>
  );
}

test('назад и вперёд синхронизируют страницу и глобальный выбранный раздел', async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={['/', '/links']} initialIndex={1}>
      <HistoryControls />
      <App />
    </MemoryRouter>,
  );
  expect(screen.getByLabelText('Текущий раздел')).toHaveTextContent(
    'Полезные ссылки',
  );
  await user.click(screen.getByRole('button', { name: 'Назад' }));
  expect(screen.getByRole('searchbox')).toBeVisible();
  expect(screen.getByLabelText('Текущий раздел')).toHaveTextContent(
    'Мастер-классы',
  );
  await user.click(screen.getByRole('button', { name: 'Вперёд' }));
  expect(screen.getByText(/Подборка готовится/)).toBeVisible();
  expect(screen.getByLabelText('Текущий раздел')).toHaveTextContent(
    'Полезные ссылки',
  );
});
