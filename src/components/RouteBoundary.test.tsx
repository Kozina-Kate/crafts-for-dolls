import { lazy, type ComponentType } from 'react';
import { act, render, screen } from '@testing-library/react';
import { RouteBoundary } from './RouteBoundary';

test('показывает Suspense до завершения ленивой загрузки', async () => {
  let resolve!: (module: { default: ComponentType }) => void;
  const page = new Promise<{ default: ComponentType }>((done) => {
    resolve = done;
  });
  const LazyPage = lazy(() => page);
  render(
    <RouteBoundary routeKey="test">
      <LazyPage />
    </RouteBoundary>,
  );
  expect(screen.getByRole('status')).toHaveTextContent('Загружаем страницу…');
  await act(async () => {
    resolve({ default: () => <h1>Страница загружена</h1> });
    await page;
  });
  expect(
    await screen.findByRole('heading', { name: 'Страница загружена' }),
  ).toBeVisible();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('обрабатывает ошибку lazy и восстанавливает границу при смене маршрута', async () => {
  const consoleError = jest
    .spyOn(console, 'error')
    .mockImplementation(() => {});
  try {
    const BrokenPage = lazy(() =>
      Promise.reject(new Error('Chunk download failed')),
    );
    const { rerender } = render(
      <RouteBoundary routeKey="broken">
        <BrokenPage />
      </RouteBoundary>,
    );
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Не удалось загрузить страницу',
    );
    expect(
      screen.getByRole('button', { name: 'Перезагрузить страницу' }),
    ).toBeVisible();
    rerender(
      <RouteBoundary routeKey="working">
        <h1>Другая страница</h1>
      </RouteBoundary>,
    );
    expect(
      screen.getByRole('heading', { name: 'Другая страница' }),
    ).toBeVisible();
  } finally {
    consoleError.mockRestore();
  }
});
