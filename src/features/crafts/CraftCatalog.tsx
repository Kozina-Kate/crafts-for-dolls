import { crafts } from '../../data/crafts';
import { useCraftFilters } from '../../hooks/useCraftFilters';
import { usePlansStore } from '../../store/usePlansStore';
import type { Craft } from '../../types/content';
import { CraftCollection } from './CraftCollection';

export function CraftCatalog({ onOpen }: { onOpen: (craft: Craft) => void }) {
  const filters = useCraftFilters(crafts);
  const savedIds = usePlansStore((state) => state.craftIds);
  const toggle = usePlansStore((state) => state.toggle);
  return (
    <CraftCollection
      title="Мастер-классы"
      crafts={crafts}
      filters={filters}
      savedIds={savedIds}
      onToggle={toggle}
      onOpen={onOpen}
      emptyMessage="Мастер-классы скоро появятся."
    />
  );
}
