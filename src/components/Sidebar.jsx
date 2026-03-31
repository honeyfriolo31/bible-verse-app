import { useState } from "react";
import { categories } from "../data/verses";

export default function Sidebar({ activeId, activeSub, onSelect }) {
  const [openCategory, setOpenCategory] = useState(null);

  const toggleCategory = (catId) => {
    setOpenCategory((prev) => (prev === catId ? null : catId));
  };

  return (
    <aside className="w-64 shrink-0 hidden md:block">
      <nav className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
        <p className="text-xs uppercase tracking-widest font-sans text-gray-400 mb-3 px-2">
          Categories
        </p>

        {categories.map((cat) => {
          const isOpen = openCategory === cat.id;

          return (
            <div key={cat.id} className="mb-1">

              {/* Category Row — clicking toggles the dropdown */}
              <button
                onClick={() => toggleCategory(cat.id)}
                className={`w-full text-left px-3 py-2 rounded-lg font-sans text-sm flex items-center justify-between transition-colors ${
                  activeId === cat.id
                    ? "bg-navy text-white font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span>{cat.icon} {cat.title}</span>
                {/* Chevron rotates when open */}
                <svg
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Subcategory Dropdown */}
              {isOpen && (
                <div className="ml-3 mt-1 border-l-2 border-gray-100 pl-3 flex flex-col gap-1">
                  {cat.subcategories.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => onSelect(cat.id, sub.id)}
                      className={`w-full text-left px-2 py-1.5 rounded-lg font-sans text-sm transition-colors ${
                        activeSub === sub.id
                          ? "bg-gold text-white font-semibold"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}

            </div>
          );
        })}
      </nav>
    </aside>
  );
}