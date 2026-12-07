import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { usePlansStore } from '../../store/usePlansStore';
import { PlannedCrafts } from '../plans/PlannedCrafts';
import { CraftCatalog } from './CraftCatalog';

beforeEach(() => {
  localStorage.clear();
  usePlansStore.setState({ craftIds: ['knitted-sweater', 'saran-reroot'] });
});

function renderSections() {
  render(
    <MemoryRouter>
      <CraftCatalog />
      <PlannedCrafts />
    </MemoryRouter>,
  );
  return {
    catalog: within(screen.getByRole('region', { name: 'Мастер-классы' })),
    plans: within(screen.getByRole('region', { name: 'Буду делать' })),
  };
}

test('каталог и подборка независимо используют поиск и фильтры', async () => {
  const user = userEvent.setup();
  const { catalog, plans } = renderSections();

  await user.selectOptions(catalog.getByLabelText('Категория'), 'Одежда');
  expect(catalog.getByRole('status')).toHaveTextContent('Найдено: 2');
  expect(plans.getByRole('status')).toHaveTextContent('Найдено: 2');

  await user.type(plans.getByRole('searchbox'), 'САРАН');
  await waitFor(() =>
    expect(plans.getByRole('status')).toHaveTextContent('Найдено: 1'),
  );
  expect(
    plans.getByRole('heading', { name: 'Перепрошивка куклы сараном' }),
  ).toBeVisible();
  expect(catalog.getByRole('searchbox')).toHaveValue('');
  expect(catalog.getByRole('status')).toHaveTextContent('Найдено: 2');

  await user.click(catalog.getByRole('button', { name: 'Сбросить' }));
  expect(catalog.getByRole('status')).toHaveTextContent('Найдено: 6');
  expect(plans.getByRole('searchbox')).toHaveValue('САРАН');
  expect(plans.getByRole('status')).toHaveTextContent('Найдено: 1');
});

test('подборка обновляется после удаления карточки с активными фильтрами', async () => {
  const user = userEvent.setup();
  const { catalog, plans } = renderSections();
  await user.selectOptions(plans.getByLabelText('Категория'), 'Одежда');
  expect(plans.getByRole('status')).toHaveTextContent('Найдено: 1');
  await user.click(plans.getByRole('button', { name: 'Убрать из подборки' }));
  expect(plans.getByRole('status')).toHaveTextContent('Найдено: 0');
  expect(plans.getByText('По вашим фильтрам ничего не найдено.')).toBeVisible();
  expect(catalog.getByRole('status')).toHaveTextContent('Найдено: 6');
  expect(usePlansStore.getState().craftIds).toEqual(['saran-reroot']);
});
