import React from 'react'


export default function HistoryList({ items = [], onPick, onClear }) {
if (!items.length) return <div className="text-sm text-slate-500">Chưa có lịch sử tìm kiếm.</div>


return (
<div>
<div className="flex items-center justify-between mb-2">
<h3 className="text-sm font-medium">Lịch sử tìm kiếm</h3>
<button onClick={onClear} className="text-sm text-red-400 hover:underline">Xóa</button>
</div>
<div className="flex flex-wrap gap-2">
{items.map((c, idx) => (
<button key={c + idx} onClick={() => onPick(c)} className="px-3 py-1 rounded-full border text-sm hover:bg-slate-100 dark:hover:bg-slate-700">
{c}
</button>
))}
</div>
</div>
)
}