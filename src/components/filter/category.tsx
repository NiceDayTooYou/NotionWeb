'use client';

import { useRecoilState, useSetRecoilState } from 'recoil';

import { GlassLayer } from '@/components/liquid-glass/glass-layer';
import { categoriesState } from '@/states/categories';
import { pageState } from '@/states/page';

export default function Category({ category }: { category: string }) {
  const [categories, setCategories] = useRecoilState(categoriesState);
  const setPage = useSetRecoilState(pageState);
  const checked = categories.selected.includes(category);
  const active = categories.active.includes(category);

  const handleCategoryClick = (category: string) => () => {
    setCategories((prevCategories) => {
      if (prevCategories.selected.includes(category)) {
        return {
          ...prevCategories,
          selected: prevCategories.selected.filter(
            (value) => value !== category
          ),
        };
      } else {
        return {
          ...prevCategories,
          selected: [...prevCategories.selected, category],
        };
      }
    });

    setPage(1);
  };

  return (
    <button
      type="button"
      data-glass-host=""
      aria-pressed={checked}
      disabled={!active}
      onClick={handleCategoryClick(category)}
      className={`glass-control ${checked ? 'is-active' : ''}`}
    >
      <GlassLayer surface="hybrid" swell={active} pull={false} />
      {category}
    </button>
  );
}
