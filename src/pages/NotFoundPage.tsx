import { Link } from 'react-router';

export function NotFoundPage({
  title = 'Страница не найдена',
}: {
  title?: string;
}) {
  return (
    <section>
      <h1>{title}</h1>
      <p>Проверьте адрес или выберите материал в каталоге.</p>
      <Link to="/">Все мастер-классы</Link>
    </section>
  );
}
