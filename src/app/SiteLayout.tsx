import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { RouteBoundary } from '../components/RouteBoundary';
import { sections, useRoutingState } from './routing/RoutingContext';

function SiteNavigation() {
  const { selectedSection } = useRoutingState();
  return (
    <nav aria-label="Разделы сайта">
      {sections.map((section) => (
        <NavLink
          key={section.id}
          to={section.to}
          end={section.to === '/'}
          className={
            selectedSection?.id === section.id ? 'selected-section' : undefined
          }
        >
          {section.label}
        </NavLink>
      ))}
    </nav>
  );
}

function SectionHeading() {
  const { selectedSection } = useRoutingState();
  return (
    <p className="eyebrow" aria-label="Текущий раздел">
      {selectedSection?.label ?? 'Страница не найдена'}
    </p>
  );
}

export function SiteLayout() {
  const { pathname } = useRoutingState();
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    document.title = 'Нора куклохоббита — мастерская вещей для кукол';
    mainRef.current?.focus();
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#content">
        К содержимому
      </a>
      <header className="site-header">
        <Link className="brand" to="/">
          Нора куклохоббита<span>Личная мастерская</span>
        </Link>
        <SiteNavigation />
      </header>
      <main id="content" ref={mainRef} tabIndex={-1}>
        {pathname === '/' && (
          <section className="intro">
            <p className="eyebrow">Маленькие вещи · Большое удовольствие</p>
            <h1>
              Сделать что-нибудь
              <br />
              для любимой куклы.
            </h1>
            <p>
              Одежда, обувь и новые образы. Место для моих мастер-классов,
              находок и планов на следующий творческий вечер.
            </p>
            <p className="draft-note">
              Первая версия мастерской. Пока здесь заготовки материалов, а не
              готовые инструкции.
            </p>
          </section>
        )}
        <SectionHeading />
        <RouteBoundary routeKey={pathname}>
          <Outlet />
        </RouteBoundary>
      </main>
      <footer>
        Нора куклохоббита · Личный проект о кукольном рукоделии.
        <p>Подборка «Буду делать» хранится только в этом браузере.</p>
      </footer>
    </>
  );
}
