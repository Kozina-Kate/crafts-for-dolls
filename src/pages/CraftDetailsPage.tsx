import { Link, useParams } from 'react-router';
import { crafts } from '../data/crafts';
import { usePlansStore } from '../store/usePlansStore';
import { NotFoundPage } from './NotFoundPage';

export default function CraftDetailsPage() {
  const { craftId } = useParams<{ craftId: string }>();
  const craft = crafts.find((item) => item.id === craftId);
  const ids = usePlansStore((state) => state.craftIds);
  const toggle = usePlansStore((state) => state.toggle);
  if (!craft) return <NotFoundPage title="Мастер-класс не найден" />;
  const saved = ids.includes(craft.id);

  return (
    <article className="craft-details">
      <Link to="/">Все мастер-классы</Link>
      <p className="eyebrow">
        {craft.category} · {craft.scale ?? 'Масштаб уточняется'} ·{' '}
        {craft.status === 'draft' ? 'Черновик материала' : 'Мастер-класс'}
      </p>
      <h1>{craft.title}</h1>
      <p>{craft.description}</p>
      <ul className="tags">
        {craft.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {craft.status === 'draft' ? (
        <p className="notice">
          Мастер-класс готовится. Инструменты, материалы и проверенные шаги
          будут добавлены автором.
        </p>
      ) : (
        <>
          <h2>Материалы и инструменты</h2>
          <ul>
            {craft.materials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>Порядок работы</h2>
          <ol>
            {craft.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </>
      )}
      {craft.safetyNote && <p className="notice">{craft.safetyNote}</p>}
      <button aria-pressed={saved} onClick={() => toggle(craft.id)}>
        {saved ? 'Убрать из подборки' : 'Буду делать'}
      </button>
    </article>
  );
}
