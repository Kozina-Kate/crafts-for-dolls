import { useState } from 'react';
import { CraftDialog } from '../components/CraftDialog';
import { Articles } from '../features/articles/Articles';
import { CraftCatalog } from '../features/crafts/CraftCatalog';
import { UsefulLinks } from '../features/links/UsefulLinks';
import { PlannedCrafts } from '../features/plans/PlannedCrafts';
import type { Craft } from '../types/content';

const sections = [
  'Мастер-классы',
  'Буду делать',
  'Статьи',
  'Полезные ссылки',
] as const;
type Section = (typeof sections)[number];

export function App() {
  const [section, setSection] = useState<Section>('Мастер-классы');
  const [selectedCraft, setSelectedCraft] = useState<Craft | null>(null);
  return (
    <>
      <a className="skip-link" href="#content">
        К содержимому
      </a>
      <header className="site-header">
        <a
          className="brand"
          href="#content"
          onClick={() => setSection('Мастер-классы')}
        >
          Нора куклохоббита<span>Личная мастерская</span>
        </a>
        <nav aria-label="Разделы сайта">
          {sections.map((name) => (
            <button
              key={name}
              aria-current={section === name ? 'page' : undefined}
              onClick={() => setSection(name)}
            >
              {name}
            </button>
          ))}
        </nav>
      </header>
      <main id="content">
        <section className="intro">
          <p className="eyebrow">Маленькие вещи · Большое удовольствие</p>
          <h1>
            Сделать что-нибудь
            <br />
            для любимой куклы.
          </h1>
          <p>
            Одежда, обувь и новые образы. Место для моих мастер-классов, находок
            и планов на следующий творческий вечер.
          </p>
          <p className="draft-note">
            Первая версия мастерской. Пока здесь заготовки материалов, а не
            готовые инструкции.
          </p>
        </section>
        <div hidden={section !== 'Мастер-классы'}>
          <CraftCatalog onOpen={setSelectedCraft} />
        </div>
        <div hidden={section !== 'Буду делать'}>
          <PlannedCrafts onOpen={setSelectedCraft} />
        </div>
        <div hidden={section !== 'Статьи'}>
          <Articles />
        </div>
        <div hidden={section !== 'Полезные ссылки'}>
          <UsefulLinks />
        </div>
      </main>
      <footer>
        Нора куклохоббита · Личный проект о кукольном рукоделии.
        <p>Подборка «Буду делать» хранится только в этом браузере.</p>
      </footer>
      <CraftDialog
        craft={selectedCraft}
        onClose={() => setSelectedCraft(null)}
      />
    </>
  );
}
