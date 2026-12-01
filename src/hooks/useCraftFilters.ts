import { useState } from 'react';
import type { Craft } from '../types/content';
import { useDebouncedValue } from './useDebouncedValue';

export type CraftFilters = ReturnType<typeof useCraftFilters>;

export function useCraftFilters(crafts: Craft[]) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');
  const search = useDebouncedValue(query).trim().toLocaleLowerCase('ru');
  const filteredCrafts = crafts.filter(
    (craft) =>
      craft.title.toLocaleLowerCase('ru').includes(search) &&
      (!category || craft.category === category) &&
      (!tag || craft.tags.includes(tag)),
  );
  const reset = () => {
    setQuery('');
    setCategory('');
    setTag('');
  };
  return {
    query,
    setQuery,
    category,
    setCategory,
    tag,
    setTag,
    filteredCrafts,
    reset,
  };
}
