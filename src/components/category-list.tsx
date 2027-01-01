export default function CategoryList({ categories }: { categories: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <span
          key={category}
          className="rounded-full border border-white/50 bg-white/45 px-3 py-1 text-sm dark:border-white/20 dark:bg-white/10"
        >
          {category}
        </span>
      ))}
    </div>
  );
}
