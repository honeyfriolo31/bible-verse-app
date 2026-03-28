import { useState } from "react";
import { categories } from "../data/verses";
import CategoryCard from "../components/CategoryCard";
import Sidebar from "../components/Sidebar";
import VerseCard from "../components/VerseCard";
import Header from "../components/Header";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState("");

  const selectedCat = categories.find((c) => c.id === activeCategory);

  // Flat search across all verses
  const searchResults = search.trim()
    ? categories.flatMap((cat) =>
        cat.subcategories.flatMap((sub) =>
          sub.verses
            .filter(
              (v) =>
                v.text.toLowerCase().includes(search.toLowerCase()) ||
                v.reference.toLowerCase().includes(search.toLowerCase()) ||
                sub.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((v) => ({ ...v, topic: sub.name, category: cat.title }))
        )
      )
    : [];

  return (
    <div className="min-h-screen bg-parchment font-sans">
      <Header onSearch={setSearch} />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Search Results */}
        {search.trim() && (
          <div>
            <h2 className="font-serif text-2xl text-navy mb-4">
              Search results for "{search}"
            </h2>
            {searchResults.length === 0 ? (
              <p className="text-gray-500 italic">No verses found.</p>
            ) : (
              <div className="grid gap-4">
                {searchResults.map((v, i) => (
                  <div key={i}>
                    <p className="text-xs text-gold uppercase tracking-widest mb-1 font-semibold">
                      {v.category} › {v.topic}
                    </p>
                    <VerseCard reference={v.reference} text={v.text} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Normal Browse View */}
        {!search.trim() && (
          <div className="flex gap-8">
            <Sidebar activeId={activeCategory} onSelect={setActiveCategory} />

            <div className="flex-1">
              {!activeCategory && (
                <>
                  <h2 className="font-serif text-2xl text-navy mb-6">
                    Choose a Category
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {categories.map((cat) => (
                      <CategoryCard
                        key={cat.id}
                        category={cat}
                        onClick={setActiveCategory}
                      />
                    ))}
                  </div>
                </>
              )}

              {selectedCat && (
                <div>
                  <button
                    onClick={() => setActiveCategory(null)}
                    className="text-sm text-gold hover:underline mb-4 inline-block"
                  >
                    ← Back to Categories
                  </button>
                  <h2 className="font-serif text-3xl text-navy mb-2">
                    {selectedCat.icon} {selectedCat.title}
                  </h2>
                  <p className="text-gray-500 text-sm mb-6">{selectedCat.description}</p>

                  {selectedCat.subcategories.map((sub) => (
                    <div key={sub.id} className="mb-8">
                      <h3 className="font-serif text-xl font-semibold text-navy border-b border-gold pb-1 mb-4">
                        {sub.name}
                      </h3>
                      <div className="grid gap-4">
                        {sub.verses.map((v, i) => (
                          <VerseCard key={i} reference={v.reference} text={v.text} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}