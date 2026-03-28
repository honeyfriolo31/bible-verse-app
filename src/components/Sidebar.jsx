import { categories } from "../data/verses";

export default function Sidebar({ activeId, onSelect }) {
  return (
    <aside className="w-64 shrink-0 hidden md:block">
      <nav className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
        <p className="text-xs uppercase tracking-widest font-sans text-gray-400 mb-3 px-2">
          Categories
        </p>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`w-full text-left px-3 py-2 rounded-lg font-sans text-sm mb-1 transition-colors ${
              activeId === cat.id
                ? "bg-navy text-white font-semibold"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {cat.icon} {cat.title}
          </button>
        ))}
      </nav>
    </aside>
  );
}