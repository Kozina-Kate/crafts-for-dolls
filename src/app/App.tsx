import { lazy } from 'react';
import { Route, Routes } from 'react-router';
import { CraftCatalog } from '../features/crafts/CraftCatalog';
import { UsefulLinks } from '../features/links/UsefulLinks';
import { PlannedCrafts } from '../features/plans/PlannedCrafts';
import { NotFoundPage } from '../pages/NotFoundPage';
import { RoutingProvider } from './routing/RoutingContext';
import { SiteLayout } from './SiteLayout';

const CraftDetailsPage = lazy(() => import('../pages/CraftDetailsPage'));
const ArticlesPage = lazy(() => import('../pages/ArticlesPage'));

// Router is supplied by main.tsx (BrowserRouter) or tests (MemoryRouter).
export function App() {
  return (
    <RoutingProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<CraftCatalog />} />
          <Route path="crafts/:craftId" element={<CraftDetailsPage />} />
          <Route path="plans" element={<PlannedCrafts />} />
          <Route path="articles" element={<ArticlesPage />} />
          <Route path="links" element={<UsefulLinks />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </RoutingProvider>
  );
}
