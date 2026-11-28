import React, { useState, useEffect } from 'react';
import { getMeasurementDefinition } from '../config/measurements';
import {
  toCanonicalCm,
  fromCanonicalCm,
  formatDisplayValue,
  feetInchesToCm,
  cmToFeetInches
} from '../utils/conversions';
import { Check, Trash2, X, AlertCircle } from 'lucide-react';

export default function MeasurementEditor({
  selectedId,
  savedData,
  preferredUnit = 'cm',
  onSave,
  onDelete,
  onClose
}) {
  const definition = getMeasurementDefinition(selectedId);
  const isCustom = selectedId === 'custom';

  const [unit, setUnit] = useState(preferredUnit);
  const [value, setValue] = useState('');
  const [customLabel, setCustomLabel] = useState('');
  const [notes, setNotes] = useState('');
  const [feet, setFeet] = useState('');
  const [inches, setInches] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Sync state whenever selected measurement or saved record changes
  useEffect(() => {
    setError('');
    if (savedData) {
      setNotes(savedData.notes || '');
      setCustomLabel(savedData.customLabel || '');

      if (selectedId === 'height' && unit === 'ft') {
        const fi = cmToFeetInches(savedData.valueInCm);
        setFeet(String(fi.feet));
        setInches(String(fi.inches));
        setValue(formatDisplayValue(fromCanonicalCm(savedData.valueInCm, 'ft')));
      } else {
        const converted = fromCanonicalCm(savedData.valueInCm, unit);
        setValue(formatDisplayValue(converted));
      }
    } else {
      setValue('');
      setNotes('');
      setFeet('');
      setInches('');
      setCustomLabel('');
    }
  }, [selectedId, savedData, unit]);

  // Handle unit switch
  const handleUnitChange = (newUnit) => {
    if (newUnit === unit) return;

    if (savedData) {
      if (selectedId === 'height' && newUnit === 'ft') {
        const fi = cmToFeetInches(savedData.valueInCm);
        setFeet(String(fi.feet));
        setInches(String(fi.inches));
      }
      setValue(formatDisplayValue(fromCanonicalCm(savedData.valueInCm, newUnit)));
    } else if (value && !isNaN(value)) {
      // Convert unsaved temporary draft accurately
      try {
        const cm = toCanonicalCm(Number(value), unit);
        if (selectedId === 'height' && newUnit === 'ft') {
          const fi = cmToFeetInches(cm);
          setFeet(String(fi.feet));
          setInches(String(fi.inches));
        }
        setValue(formatDisplayValue(fromCanonicalCm(cm, newUnit)));
      } catch (e) {
        // Leave value as is if invalid
      }
    }
    setUnit(newUnit);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');

    let canonicalCm;
    try {
      if (selectedId === 'height' && unit === 'ft') {
        if (!feet && !inches) {
          throw new Error('Please enter feet and inches');
        }
        canonicalCm = feetInchesToCm(feet, inches);
      } else {
        if (!value || isNaN(value)) {
          throw new Error('Please enter a valid numeric measurement');
        }
        canonicalCm = toCanonicalCm(Number(value), unit);
      }

      setSaving(true);
      await onSave({
        measurementType: selectedId,
        customLabel: isCustom ? customLabel : null,
        value: Number(value),
        canonicalCm,
        unit,
        notes
      });
      setSaving(false);
    } catch (err) {
      const serverMsg = err.response?.data?.message || err.message || 'Validation error saving measurement';
      setError(serverMsg);
      setSaving(false);
    }
  };

  if (!selectedId) {
    return (
      <div className="bg-white border border-stone-200 rounded-md p-6 text-center text-stone-500">
        <p className="text-sm">Click on any body region in the diagram or choose from the list to view and edit measurements.</p>
      </div>
    );
  }

  const title = isCustom ? 'Custom Measurement' : (definition?.name || selectedId);

  return (
    <div className="bg-white border border-stone-200 rounded-md p-6 shadow-xs relative">
      <div className="flex items-start justify-between border-b border-stone-200 pb-4 mb-4">
        <div>
          <h3 className="text-base font-semibold text-stone-900">{title}</h3>
          <p className="text-xs text-stone-500 mt-0.5">
            {definition?.category ? `Category: ${definition.category.replace('_', ' ')}` : 'Personal custom entry'}
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-600 p-1 rounded"
            title="Close editor"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {definition?.instructions && (
        <div className="mb-4 bg-stone-50 border border-stone-200 rounded p-3 text-xs text-stone-700">
          <strong className="font-semibold block mb-1 text-stone-900">How to measure:</strong>
          {definition.instructions}
        </div>
      )}

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded p-3 text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        {isCustom && (
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Custom Measurement Name *
            </label>
            <input
              type="text"
              required
              value={customLabel}
              onChange={(e) => setCustomLabel(e.target.value)}
              placeholder="e.g. Hat circumference, Palm width"
              className="w-full text-sm border border-stone-300 rounded px-3 py-2 focus:outline-hidden focus:border-stone-800"
            />
          </div>
        )}

        {/* Unit Selector */}
        <div>
          <label className="block text-xs font-medium text-stone-700 mb-1">Unit of Measurement</label>
          <div className="grid grid-cols-4 gap-1.5 bg-stone-100 p-1 rounded border border-stone-200 text-xs font-medium">
            {['cm', 'in', 'm', 'ft'].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => handleUnitChange(u)}
                className={`py-1.5 text-center rounded transition ${
                  unit === u
                    ? 'bg-white text-stone-900 shadow-xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {u.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Input Field */}
        {selectedId === 'height' && unit === 'ft' ? (
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">Height (Feet and Inches)</label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <input
                  type="number"
                  min="0"
                  max="8"
                  value={feet}
                  onChange={(e) => setFeet(e.target.value)}
                  placeholder="Feet (e.g. 5)"
                  className="w-full text-sm border border-stone-300 rounded px-3 py-2 focus:outline-hidden focus:border-stone-800"
                />
              </div>
              <div>
                <input
                  type="number"
                  min="0"
                  max="11.99"
                  step="0.1"
                  value={inches}
                  onChange={(e) => setInches(e.target.value)}
                  placeholder="Inches (e.g. 9)"
                  className="w-full text-sm border border-stone-300 rounded px-3 py-2 focus:outline-hidden focus:border-stone-800"
                />
              </div>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Measurement Value ({unit}) *
            </label>
            <input
              type="number"
              step="any"
              required
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={`Enter value in ${unit}`}
              className="w-full text-sm border border-stone-300 rounded px-3 py-2 focus:outline-hidden focus:border-stone-800"
            />
          </div>
        )}

        {/* Notes */}
        <div>
          <label className="block text-xs font-medium text-stone-700 mb-1">Optional Notes</label>
          <textarea
            rows="2"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Measured after dinner, snug fit, suit fit preference..."
            className="w-full text-sm border border-stone-300 rounded px-3 py-2 focus:outline-hidden focus:border-stone-800"
          />
        </div>

        {/* Saved status & timestamps */}
        {savedData && (
          <div className="text-[11px] text-stone-500 bg-stone-50 p-2 rounded border border-stone-200">
            Canonical database value: <strong>{savedData.valueInCm.toFixed(2)} cm</strong>
            {savedData.updatedAt && (
              <span className="block mt-0.5">
                Last updated: {new Date(savedData.updatedAt).toLocaleDateString()}
              </span>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center justify-between pt-2">
          {savedData ? (
            <button
              type="button"
              onClick={() => onDelete(savedData._id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded border border-red-200 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          ) : (
            <div />
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 rounded transition disabled:opacity-50"
          >
            <Check className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Measurement'}
          </button>
        </div>
      </form>
    </div>
  );
}
