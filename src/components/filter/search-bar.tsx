'use client';

import { ChangeEvent } from 'react';

import { BsSearch } from 'react-icons/bs';
import { IoMdClose } from 'react-icons/io';
import { useRecoilState } from 'recoil';

import { GlassLayer } from '@/components/liquid-glass/glass-layer';
import useFocus from '@/hooks/use-focus';
import useHover from '@/hooks/use-hover';
import { queryState } from '@/states/query';

export default function SearchBar() {
  const [query, setQuery] = useRecoilState(queryState);
  const { ref: hoverRef, isHovering } = useHover<HTMLDivElement>();
  const { ref: focusRef, isFocusing } = useFocus<HTMLInputElement>();

  const handleInputClear = () => {
    setQuery('');
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <div
      ref={hoverRef}
      data-glass-host=""
      className="glass-search relative mx-auto w-full max-w-[24rem] md:mx-0"
    >
      <GlassLayer surface="frosted" swell={false} pull={false} />
      <BsSearch className="pointer-events-none absolute left-5 text-lg opacity-60" />
      {query && (isHovering || isFocusing) && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={handleInputClear}
          className="absolute right-4 flex h-8 w-8 items-center justify-center rounded-full"
        >
          <IoMdClose className="text-lg" />
        </button>
      )}
      <input
        ref={focusRef}
        type="text"
        placeholder="Search posts"
        aria-label="Search posts"
        onChange={handleInputChange}
        value={query}
        className="w-full rounded-full py-3 pl-12 pr-12 text-lg font-medium"
      />
    </div>
  );
}
