export default function VerseCard({ reference, text }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(`${reference} — "${text}"`);
    alert("Verse copied!");
  };

  return (
    <div className=" bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <p className="font-serif text-base text-gray-700 italic leading-relaxed mb-3">
        "{text}"
      </p>
      <div className="flex items-center justify-between">
        <span className="font-sans text-sm font-bold text-gold">{reference}</span>
        <button
          onClick={handleCopy}
          className="text-xs text-gray-400 hover:text-navy transition-colors font-sans"
        >
          📋 Copy
        </button>
      </div>
    </div>
  );
}