import { crafts } from '../../data/crafts';
import { usePlansStore } from '../../store/usePlansStore';
import type { Craft } from '../../types/content';
import { CraftCollection } from '../crafts/CraftCollection';

export function PlannedCrafts({ onOpen }: { onOpen: (craft: Craft) => void }) {
  const ids = usePlansStore((state) => state.craftIds);
  return (
    <CraftCollection
      title="Буду делать"
      crafts={crafts.filter((craft) => ids.includes(craft.id))}
      onOpen={onOpen}
      emptyMessage="Подборка пока пуста. Сохраните интересные мастер-классы из каталога."
    />
  );
}
