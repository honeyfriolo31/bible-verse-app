export default function Header({ onSearch }) {
  return (
    <header className="bg-navy text-white py-6 px-8 shadow-lg">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-wide">📖 Word of Life</h1>
          <p className="text-blue-200 text-sm mt-1 font-sans">
            Bible verses for every season of life
          </p>
        </div>
        <input
          type="text"
          placeholder="Search verses or topics..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full md:w-72 px-4 py-2 rounded-lg text-gray-800 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold"
        />
      </div>
    </header>
  );
}