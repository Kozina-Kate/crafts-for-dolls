import { Component, Suspense, type ReactNode } from 'react';

class RouteErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed)
      return (
        <section role="alert">
          <h1>Не удалось загрузить страницу</h1>
          <p>Проверьте подключение к интернету и попробуйте ещё раз.</p>
          <button onClick={() => window.location.reload()}>
            Перезагрузить страницу
          </button>
        </section>
      );
    return this.props.children;
  }
}

export function RouteBoundary({
  children,
  routeKey,
}: {
  children: ReactNode;
  routeKey: string;
}) {
  return (
    <RouteErrorBoundary key={routeKey}>
      <Suspense
        fallback={
          <p role="status" className="notice">
            Загружаем страницу…
          </p>
        }
      >
        {children}
      </Suspense>
    </RouteErrorBoundary>
  );
}
