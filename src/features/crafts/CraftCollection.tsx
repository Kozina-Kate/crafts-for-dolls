import { useId } from 'react';
import { Link } from 'react-router';
import type { CraftFilters } from '../../hooks/useCraftFilters';
import { categories, type Craft } from '../../types/content';

interface Props {
  title: string;
  crafts: Craft[];
  filters: CraftFilters;
  savedIds: string[];
  onToggle: (id: string) => void;
  emptyMessage: string;
}

export function CraftCollection({
  title,
  crafts,
  filters,
  savedIds,
  onToggle,
  emptyMessage,
}: Props) {
  const id = useId();
  const tags = [...new Set(crafts.flatMap((craft) => craft.tags))].sort();
  return (
    <section aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <h2 id={`${id}-title`}>{title}</h2>
        <span>{crafts.length} материалов</span>
      </div>
      <div className="filters">
        <label>
          Поиск
          <input
            type="search"
            value={filters.query}
            onChange={(event) => filters.setQuery(event.target.value)}
            placeholder="Название мастер-класса"
          />
        </label>
        <label>
          Категория
          <select
            value={filters.category}
            onChange={(event) => filters.setCategory(event.target.value)}
          >
            <option value="">Все категории</option>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          Техника или материал
          <select
            value={filters.tag}
            onChange={(event) => filters.setTag(event.target.value)}
          >
            <option value="">Все техники и материалы</option>
            {tags.map((tag) => (
              <option key={tag}>{tag}</option>
            ))}
          </select>
        </label>
        <button className="quiet" onClick={filters.reset}>
          Сбросить
        </button>
      </div>
      <p className="result-count" role="status">
        Найдено: {filters.filteredCrafts.length}
      </p>
      {filters.filteredCrafts.length ? (
        <div className="cards">
          {filters.filteredCrafts.map((craft) => {
            const saved = savedIds.includes(craft.id);
            return (
              <article className="card" key={craft.id}>
                <div
                  className="image-placeholder"
                  aria-label="Место для авторского фото"
                >
                  <span>{craft.category}</span>
                  <small>Здесь будет моё фото</small>
                </div>
                <div className="card-body">
                  <p className="eyebrow">
                    {craft.scale ?? 'Масштаб уточняется'} ·{' '}
                    {craft.status === 'draft' ? 'Черновик' : 'Мастер-класс'}
                  </p>
                  <h3>{craft.title}</h3>
                  <p>{craft.description}</p>
                  <ul className="tags">
                    {craft.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="card-actions">
                    <Link
                      className="button-link"
                      to={`/crafts/${craft.id}`}
                      aria-label={`Подробнее: ${craft.title}`}
                    >
                      Подробнее
                    </Link>
                    <button
                      className="quiet"
                      aria-pressed={saved}
                      onClick={() => onToggle(craft.id)}
                    >
                      {saved ? 'Убрать из подборки' : 'Буду делать'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="empty">
          {crafts.length
            ? 'По вашим фильтрам ничего не найдено.'
            : emptyMessage}
        </p>
      )}
    </section>
  );
}
