'use client';

import { useRecoilState } from 'recoil';

import Category from '@/components/filter/category';
import { GlassControl } from '@/components/glass-host';
import { categoriesState } from '@/states/categories';

export default function CategoryFilter({
  allCategories,
}: {
  allCategories: string[];
}) {
  const [categories, setCategories] = useRecoilState(categoriesState);
  const clearAllActive = categories.selected.length > 0;

  const handleClearAll = () => {
    setCategories({
      selected: [],
      active: [],
    });
  };

  return (
    <div className="flex flex-col items-center space-y-4 md:items-start">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-bold">Search by topics</h2>
        <GlassControl
          onClick={handleClearAll}
          disabled={!clearAllActive}
          className="glass-control text-sm"
        >
          Clear All
        </GlassControl>
      </div>
      <div className="flex min-h-[56px] w-full max-w-[36rem] flex-wrap justify-start gap-2">
        {allCategories.map((category) => (
          <Category key={category} category={category} />
        ))}
      </div>
    </div>
  );
}
