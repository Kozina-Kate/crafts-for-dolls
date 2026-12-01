import { act, renderHook } from '@testing-library/react';
import { crafts } from '../data/crafts';
import { useCraftFilters } from './useCraftFilters';

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

test('совмещает поиск без учёта регистра, категорию и тег', () => {
  const { result } = renderHook(() => useCraftFilters(crafts));
  act(() => {
    result.current.setQuery(' КОФТА ');
    result.current.setCategory('Одежда');
    result.current.setTag('Вязание');
  });
  act(() => jest.advanceTimersByTime(250));
  expect(result.current.filteredCrafts.map((craft) => craft.id)).toEqual([
    'knitted-sweater',
  ]);
  act(() => result.current.setTag('Саран'));
  expect(result.current.filteredCrafts).toEqual([]);
});

test('сбрасывает фильтры и возвращает все карточки', () => {
  const { result } = renderHook(() => useCraftFilters(crafts));
  act(() => {
    result.current.setQuery('Кофта');
    result.current.setCategory('Одежда');
  });
  act(() => jest.advanceTimersByTime(250));
  act(() => result.current.reset());
  act(() => jest.advanceTimersByTime(250));
  expect(result.current.filteredCrafts).toHaveLength(crafts.length);
});

test('разные экземпляры хука имеют независимые фильтры', () => {
  const first = renderHook(() => useCraftFilters(crafts));
  const second = renderHook(() => useCraftFilters(crafts));
  act(() => first.result.current.setCategory('Обувь'));
  expect(first.result.current.filteredCrafts).toHaveLength(1);
  expect(second.result.current.filteredCrafts).toHaveLength(crafts.length);
});
