import { crafts } from '../../data/crafts';
import { useCraftFilters } from '../../hooks/useCraftFilters';
import { usePlansStore } from '../../store/usePlansStore';
import type { Craft } from '../../types/content';
import { CraftCollection } from '../crafts/CraftCollection';

export function PlannedCrafts({ onOpen }: { onOpen: (craft: Craft) => void }) {
  const ids = usePlansStore((state) => state.craftIds);
  const toggle = usePlansStore((state) => state.toggle);
  const plannedCrafts = crafts.filter((craft) => ids.includes(craft.id));
  const filters = useCraftFilters(plannedCrafts);
  return (
    <CraftCollection
      title="Буду делать"
      crafts={plannedCrafts}
      filters={filters}
      savedIds={ids}
      onToggle={toggle}
      onOpen={onOpen}
      emptyMessage="Подборка пока пуста. Сохраните интересные мастер-классы из каталога."
    />
  );
}
