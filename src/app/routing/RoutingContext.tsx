import { createContext, useContext, type ReactNode } from 'react';
import { matchPath, useLocation } from 'react-router';

export const sections = [
  { id: 'crafts', label: 'Мастер-классы', to: '/' },
  { id: 'plans', label: 'Буду делать', to: '/plans' },
  { id: 'articles', label: 'Статьи', to: '/articles' },
  { id: 'links', label: 'Полезные ссылки', to: '/links' },
] as const;

interface RoutingState {
  selectedSection: (typeof sections)[number] | null;
  pathname: string;
}

const RoutingContext = createContext<RoutingState | null>(null);

export function RoutingProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const sectionPath = matchPath('/crafts/:craftId', pathname) ? '/' : pathname;
  const selectedSection =
    sections.find((section) =>
      matchPath({ path: section.to, end: true }, sectionPath),
    ) ?? null;
  // URL is the single source of truth: direct links and Back/Forward stay in sync.
  // Context is the global routing store; no independent mutable URL copy is needed.
  return (
    <RoutingContext.Provider value={{ selectedSection, pathname }}>
      {children}
    </RoutingContext.Provider>
  );
}

export function useRoutingState() {
  const state = useContext(RoutingContext);
  if (!state) throw new Error('useRoutingState requires RoutingProvider');
  return state;
}
