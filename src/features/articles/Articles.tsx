import { articles } from '../../data/articles';

export function Articles() {
  return (
    <section aria-labelledby="articles-title">
      <h2 id="articles-title">Статьи про кукол</h2>
      <p>Заметки о хобби, личном опыте и организации мастерской.</p>
      <div className="cards">
        {articles.map((article) => (
          <article className="card card-body" key={article.id}>
            <p className="eyebrow">
              {article.topic} ·{' '}
              {article.status === 'draft' ? 'План статьи' : 'Статья'}
            </p>
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
            {article.status === 'draft' ? (
              <p className="draft-note">Текст готовится к публикации.</p>
            ) : (
              article.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
