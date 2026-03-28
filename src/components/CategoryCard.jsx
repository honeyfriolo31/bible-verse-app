export default function CategoryCard({ category, onClick }) {
  return (
    <div
      onClick={() => onClick(category.id)}
      className={`cursor-pointer border-2 rounded-xl p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 ${category.color}`}
    >
      <div className="text-4xl mb-3">{category.icon}</div>
      <h2 className="font-serif text-xl font-bold text-navy mb-1">{category.title}</h2>
      <p className="text-gray-500 text-sm font-sans">{category.description}</p>
      <p className="mt-3 text-xs font-sans text-gold font-semibold uppercase tracking-widest">
        {category.subcategories.length} topics →
      </p>
    </div>
  );
}