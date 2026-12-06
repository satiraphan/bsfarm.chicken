const languages = ['ไทย', 'မြန်မာ', 'EN'];

export default function Navbar({ activeLanguage, onLanguageChange }) {
  return (
    <header className="mb-6 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-medium text-emerald-600">Broiler Farm Management</p>
        <h1 className="text-2xl font-bold text-slate-900">Operations Dashboard</h1>
      </div>
      <div className="flex gap-2 text-sm">
        {languages.map((language) => (
          <button
            key={language}
            type="button"
            onClick={() => onLanguageChange(language)}
            className={`rounded-full border px-3 py-2 ${activeLanguage === language ? 'border-emerald-500 bg-emerald-100 text-emerald-700' : 'border-slate-200 bg-slate-100 text-slate-700'}`}
          >
            {language}
          </button>
        ))}
      </div>
    </header>
  );
}
