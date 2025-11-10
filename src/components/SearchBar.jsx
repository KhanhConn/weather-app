import React, { useState, useEffect } from 'react';

export default function SearchBar({ onSearch, loading, clearOnSuccess = false }) {
  const [value, setValue] = useState('');
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('searchHistory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(history));
  }, [history]);

  function submit(e) {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    onSearch(v);
    if (!history.includes(v)) setHistory([v, ...history]);
    if (clearOnSuccess) setValue('');
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={submit} className="flex gap-2 mb-2">
        <input
          className="flex-1 rounded-lg border px-4 py-2 bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 transition"
          placeholder="Nhập tên thành phố..."
          value={value}
          onChange={e => setValue(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center disabled:opacity-50 transition"
          disabled={loading}
        >
          {loading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
          ) : 'Tìm'}
        </button>
      </form>

      {history.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {history.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onSearch(item)}
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600 text-sm transition"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
