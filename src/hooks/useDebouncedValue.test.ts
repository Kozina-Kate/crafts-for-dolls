import { act, renderHook } from '@testing-library/react';
import { useDebouncedValue } from './useDebouncedValue';

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

test('обновляет значение только после задержки', () => {
  const { result, rerender } = renderHook(
    ({ value }) => useDebouncedValue(value),
    { initialProps: { value: 'а' } },
  );
  rerender({ value: 'б' });
  expect(result.current).toBe('а');
  act(() => jest.advanceTimersByTime(250));
  expect(result.current).toBe('б');
});

test('отменяет предыдущий таймер и очищает таймер после размонтирования', () => {
  const { result, rerender, unmount } = renderHook(
    ({ value }) => useDebouncedValue(value),
    { initialProps: { value: 'а' } },
  );
  rerender({ value: 'б' });
  act(() => jest.advanceTimersByTime(200));
  rerender({ value: 'в' });
  act(() => jest.advanceTimersByTime(50));
  expect(result.current).toBe('а');
  act(() => jest.advanceTimersByTime(200));
  expect(result.current).toBe('в');
  rerender({ value: 'г' });
  unmount();
  expect(jest.getTimerCount()).toBe(0);
});
