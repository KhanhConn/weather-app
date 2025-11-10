import React from 'react'


export default function ThemeToggle({ theme, setTheme }) {
return (
<div className="flex items-center gap-2">
<button
onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
className="px-3 py-1 rounded-md border text-sm">
{theme === 'dark' ? 'Light' : 'Dark'}
</button>
</div>
)
}