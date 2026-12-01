import { usefulLinks } from '../../data/usefulLinks';

export function UsefulLinks() {
  return (
    <section aria-labelledby="links-title">
      <h2 id="links-title">Полезные ссылки</h2>
      <p>
        Здесь будут собраны выбранные автором ресурсы: материалы, инструменты и
        сообщества.
      </p>
      {usefulLinks.length ? (
        <div className="cards">
          {usefulLinks.map((link) => (
            <article className="card card-body" key={link.id}>
              <p className="eyebrow">{link.category}</p>
              <h3>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.title}
                  <span className="sr-only"> (откроется в новой вкладке)</span>
                </a>
              </h3>
              <p>{link.description}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty">
          Подборка готовится. Добавим только действительно полезные и
          проверенные ресурсы.
        </p>
      )}
    </section>
  );
}
