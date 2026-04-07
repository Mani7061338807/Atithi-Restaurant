'use client';

interface CategoryTabsProps<T extends string> {
  categories: readonly T[];
  activeCategory: T;
  onCategoryChange: (category: T) => void;
}

function CategoryTabs<T extends string>({ categories, activeCategory, onCategoryChange }: CategoryTabsProps<T>) {
  return (
    <div className="flex flex-wrap gap-3 mb-16 border-b border-gold/5 pb-8 overflow-x-auto no-scrollbar scroll-smooth">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-8 py-3 rounded-xl font-bold transition-all whitespace-nowrap border-2 ${
            activeCategory === category
              ? 'bg-gold border-gold text-background-dark scale-105 shadow-[0_10px_30px_-5px_rgba(212,175,55,0.4)]'
              : 'bg-surface border-gold/10 text-foreground/60 hover:border-gold/30 hover:text-gold'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryTabs;
