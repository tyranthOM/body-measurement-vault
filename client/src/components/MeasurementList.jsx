import React, { useState } from 'react';
import { MEASUREMENT_REGISTRY } from '../config/measurements';
import { fromCanonicalCm, formatDisplayValue } from '../utils/conversions';
import { Search, CheckCircle2, CircleDashed, Plus } from 'lucide-react';

export default function MeasurementList({
  savedMeasurements = {},
  selectedId,
  currentUnit = 'cm',
  onSelect
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'saved' | 'missing'

  const filteredItems = MEASUREMENT_REGISTRY.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const isSaved = Boolean(savedMeasurements[item.id]);

    if (filter === 'saved') return matchesSearch && isSaved;
    if (filter === 'missing') return matchesSearch && !isSaved;
    return matchesSearch;
  });

  return (
    <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
      <div className="p-4 border-b border-stone-200 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-stone-900">All Measurements</h3>
          <button
            onClick={() => onSelect('custom')}
            className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 px-2.5 py-1 rounded transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Custom
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search measurements..."
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-stone-300 rounded focus:outline-hidden focus:border-stone-800"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded transition ${
              filter === 'all' ? 'bg-stone-900 text-white font-medium' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            All ({MEASUREMENT_REGISTRY.length})
          </button>
          <button
            onClick={() => setFilter('saved')}
            className={`px-2.5 py-1 rounded transition ${
              filter === 'saved' ? 'bg-stone-900 text-white font-medium' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            Saved ({Object.keys(savedMeasurements).length})
          </button>
          <button
            onClick={() => setFilter('missing')}
            className={`px-2.5 py-1 rounded transition ${
              filter === 'missing' ? 'bg-stone-900 text-white font-medium' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            Missing ({MEASUREMENT_REGISTRY.length - Object.keys(savedMeasurements).length})
          </button>
        </div>
      </div>

      <div className="divide-y divide-stone-100 max-h-[460px] overflow-y-auto">
        {filteredItems.map((item) => {
          const record = savedMeasurements[item.id];
          const isSelected = selectedId === item.id;
          const displayVal = record
            ? formatDisplayValue(fromCanonicalCm(record.valueInCm, currentUnit))
            : null;

          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`w-full text-left px-4 py-3 flex items-center justify-between transition hover:bg-stone-50 ${
                isSelected ? 'bg-stone-100 border-l-2 border-stone-900' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                {record ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <CircleDashed className="w-4 h-4 text-stone-300 shrink-0" />
                )}
                <div>
                  <div className="text-xs font-medium text-stone-900">{item.name}</div>
                  <div className="text-[11px] text-stone-500 capitalize">{item.type}</div>
                </div>
              </div>

              <div className="text-right">
                {record ? (
                  <span className="text-xs font-semibold text-stone-900">
                    {displayVal} {currentUnit}
                  </span>
                ) : (
                  <span className="text-[11px] text-stone-400">Not recorded</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
