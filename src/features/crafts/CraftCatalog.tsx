import { crafts } from '../../data/crafts';
import type { Craft } from '../../types/content';
import { CraftCollection } from './CraftCollection';

export function CraftCatalog({ onOpen }: { onOpen: (craft: Craft) => void }) {
  return (
    <CraftCollection
      title="Мастер-классы"
      crafts={crafts}
      onOpen={onOpen}
      emptyMessage="Мастер-классы скоро появятся."
    />
  );
}
