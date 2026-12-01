import { useEffect, useRef } from 'react';
import type { Craft } from '../types/content';

export function CraftDialog({
  craft,
  onClose,
}: {
  craft: Craft | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (craft && dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, [craft]);
  return (
    <dialog ref={ref} aria-labelledby="craft-title" onClose={onClose}>
      {craft && (
        <>
          <p className="eyebrow">
            {craft.status === 'draft' ? 'Черновик материала' : 'Мастер-класс'}
          </p>
          <h2 id="craft-title">{craft.title}</h2>
          <p>{craft.description}</p>
          {craft.status === 'draft' ? (
            <p className="notice">
              Мастер-класс готовится. Инструменты, материалы и проверенные шаги
              будут добавлены автором.
            </p>
          ) : (
            <>
              <h3>Материалы и инструменты</h3>
              <ul>
                {craft.materials.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3>Порядок работы</h3>
              <ol>
                {craft.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </>
          )}
          {craft.safetyNote && <p className="notice">{craft.safetyNote}</p>}
          <button autoFocus onClick={onClose}>
            Закрыть
          </button>
        </>
      )}
    </dialog>
  );
}
