import React from 'react';

/**
 * High-fidelity, polished interactive 2D Human Body Map SVG Component.
 * Supports Front and Back views.
 * Crisp anatomy styling with modern contours, precision callout badges,
 * subtle drop-shadows, and keyboard accessibility.
 */
export default function BodyMap({
  view = 'front',
  selectedId,
  savedMeasurements = {},
  onSelectRegion
}) {
  const isSaved = (id) => Boolean(savedMeasurements[id]);

  const getRegionStyle = (id) => {
    const isSel = selectedId === id;
    const hasData = isSaved(id);

    if (isSel) {
      return {
        fill: '#3b82f6',
        fillOpacity: 0.9,
        stroke: '#1d4ed8',
        strokeWidth: 2,
        cursor: 'pointer',
        filter: 'drop-shadow(0 2px 6px rgba(59, 130, 246, 0.4))',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
      };
    }
    if (hasData) {
      return {
        fill: '#10b981',
        fillOpacity: 0.45,
        stroke: '#059669',
        strokeWidth: 1.5,
        cursor: 'pointer',
        filter: 'drop-shadow(0 1px 3px rgba(16, 185, 129, 0.2))',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
      };
    }
    return {
      fill: '#f1f5f9',
      fillOpacity: 0.85,
      stroke: '#cbd5e1',
      strokeWidth: 1.25,
      cursor: 'pointer',
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
    };
  };

  return (
    <div className="relative w-full max-w-[360px] mx-auto select-none flex flex-col items-center">
      {/* Visual background grid pattern */}
      <div className="relative w-full p-4 rounded-xl border border-slate-200/80 bg-white/70 backdrop-blur-md shadow-xs">
        <svg
          viewBox="0 0 300 620"
          className="w-full h-auto"
          role="img"
          aria-label={`Interactive 2D Human Body Diagram - ${view === 'front' ? 'Front' : 'Back'} View`}
        >
          <defs>
            <linearGradient id="bodyBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.06" />
            </filter>
          </defs>

          {/* Background reference mannequin silhouette */}
          <g opacity="0.08" pointerEvents="none">
            <ellipse cx="150" cy="55" rx="34" ry="44" fill="#0f172a" />
            <path d="M135 95 L135 125 L165 125 L165 95 Z" fill="#0f172a" />
            <path d="M 80 145 C 100 130, 200 130, 220 145 L 205 315 C 190 320, 110 320, 95 315 Z" fill="#0f172a" />
          </g>

          {/* 1. HEAD / HEIGHT */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Head and Total Height"
            onClick={() => onSelectRegion('height')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('height')}
            className="focus:outline-hidden group"
          >
            <ellipse
              cx="150"
              cy="55"
              rx="30"
              ry="40"
              style={getRegionStyle('height')}
              className="hover:brightness-95"
            />
            <text x="150" y="58" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={selectedId === 'height' ? '#ffffff' : '#1e293b'} pointerEvents="none">
              {isSaved('height') ? '✓ Height' : 'Height'}
            </text>
          </g>

          {/* 2. NECK */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Neck Circumference"
            onClick={() => onSelectRegion('neck_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('neck_circumference')}
            className="focus:outline-hidden"
          >
            <path
              d="M 137 94 L 163 94 L 168 122 L 132 122 Z"
              style={getRegionStyle('neck_circumference')}
              className="hover:brightness-95"
            />
            <text x="150" y="112" textAnchor="middle" fontSize="8" fontWeight="600" fill={selectedId === 'neck_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">
              Neck
            </text>
          </g>

          {/* 3. SHOULDERS */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Shoulder Width"
            onClick={() => onSelectRegion('shoulder_width')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('shoulder_width')}
            className="focus:outline-hidden"
          >
            <path
              d="M 80 140 Q 150 123 220 140 L 210 162 Q 150 146 90 162 Z"
              style={getRegionStyle('shoulder_width')}
              className="hover:brightness-95"
            />
            <text x="150" y="153" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={selectedId === 'shoulder_width' ? '#ffffff' : '#334155'} pointerEvents="none">
              Shoulder Width
            </text>
          </g>

          {/* 4. CHEST */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Chest Circumference"
            onClick={() => onSelectRegion('chest_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('chest_circumference')}
            className="focus:outline-hidden"
          >
            <path
              d="M 92 165 Q 150 152 208 165 L 204 216 Q 150 219 96 216 Z"
              style={getRegionStyle('chest_circumference')}
              className="hover:brightness-95"
            />
            <text x="150" y="193" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={selectedId === 'chest_circumference' ? '#ffffff' : '#1e293b'} pointerEvents="none">
              {view === 'front' ? 'Chest' : 'Upper Back'}
            </text>
          </g>

          {/* 5. TORSO LENGTH (Vertical line indicator) */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Torso Length"
            onClick={() => onSelectRegion('torso_length')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('torso_length')}
            className="focus:outline-hidden"
          >
            <rect
              x="146"
              y="124"
              width="8"
              height="146"
              rx="4"
              style={getRegionStyle('torso_length')}
            />
          </g>

          {/* 6. WAIST */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Waist Circumference"
            onClick={() => onSelectRegion('waist_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('waist_circumference')}
            className="focus:outline-hidden"
          >
            <path
              d="M 98 218 Q 150 221 202 218 L 197 262 Q 150 265 103 262 Z"
              style={getRegionStyle('waist_circumference')}
              className="hover:brightness-95"
            />
            <text x="150" y="243" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={selectedId === 'waist_circumference' ? '#ffffff' : '#1e293b'} pointerEvents="none">
              Waist
            </text>
          </g>

          {/* 7. HIPS */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Hip Circumference"
            onClick={() => onSelectRegion('hip_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('hip_circumference')}
            className="focus:outline-hidden"
          >
            <path
              d="M 102 264 Q 150 266 198 264 L 208 314 Q 150 318 92 314 Z"
              style={getRegionStyle('hip_circumference')}
              className="hover:brightness-95"
            />
            <text x="150" y="292" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={selectedId === 'hip_circumference' ? '#ffffff' : '#1e293b'} pointerEvents="none">
              {view === 'front' ? 'Hips' : 'Hips / Glutes'}
            </text>
          </g>

          {/* ARMS - BICEP */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Bicep Circumference"
            onClick={() => onSelectRegion('bicep_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('bicep_circumference')}
            className="focus:outline-hidden"
          >
            <path d="M 78 150 L 92 166 L 77 220 L 61 210 Z" style={getRegionStyle('bicep_circumference')} />
            <path d="M 222 150 L 239 210 L 223 220 L 208 166 Z" style={getRegionStyle('bicep_circumference')} />
            <text x="67" y="188" textAnchor="middle" fontSize="7" fontWeight="600" fill={selectedId === 'bicep_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Bicep</text>
            <text x="233" y="188" textAnchor="middle" fontSize="7" fontWeight="600" fill={selectedId === 'bicep_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Bicep</text>
          </g>

          {/* ARMS - FOREARM */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Forearm Circumference"
            onClick={() => onSelectRegion('forearm_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('forearm_circumference')}
            className="focus:outline-hidden"
          >
            <path d="M 61 212 L 77 222 L 66 282 L 52 275 Z" style={getRegionStyle('forearm_circumference')} />
            <path d="M 239 212 L 248 275 L 234 282 L 223 222 Z" style={getRegionStyle('forearm_circumference')} />
            <text x="63" y="250" textAnchor="middle" fontSize="6.5" fontWeight="600" fill={selectedId === 'forearm_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Forearm</text>
            <text x="237" y="250" textAnchor="middle" fontSize="6.5" fontWeight="600" fill={selectedId === 'forearm_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Forearm</text>
          </g>

          {/* WRISTS */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Wrist Circumference"
            onClick={() => onSelectRegion('wrist_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('wrist_circumference')}
            className="focus:outline-hidden"
          >
            <rect x="50" y="276" width="18" height="15" rx="3.5" style={getRegionStyle('wrist_circumference')} />
            <rect x="232" y="276" width="18" height="15" rx="3.5" style={getRegionStyle('wrist_circumference')} />
          </g>

          {/* HANDS */}
          <path d="M 51 292 Q 47 315 57 322 Q 67 315 66 292 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
          <path d="M 233 292 Q 232 315 242 322 Q 252 315 248 292 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />

          {/* THIGHS */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Thigh Circumference"
            onClick={() => onSelectRegion('thigh_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('thigh_circumference')}
            className="focus:outline-hidden"
          >
            <path d="M 94 316 L 144 320 L 137 430 L 96 425 Z" style={getRegionStyle('thigh_circumference')} />
            <path d="M 156 320 L 206 316 L 204 425 L 163 430 Z" style={getRegionStyle('thigh_circumference')} />
            <text x="115" y="375" textAnchor="middle" fontSize="8" fontWeight="600" fill={selectedId === 'thigh_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Thigh</text>
            <text x="185" y="375" textAnchor="middle" fontSize="8" fontWeight="600" fill={selectedId === 'thigh_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Thigh</text>
          </g>

          {/* KNEES */}
          <circle cx="116" cy="437" r="11" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
          <circle cx="184" cy="437" r="11" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />

          {/* CALVES */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Calf Circumference"
            onClick={() => onSelectRegion('calf_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('calf_circumference')}
            className="focus:outline-hidden"
          >
            <path d="M 101 448 L 132 448 L 127 535 L 109 535 Z" style={getRegionStyle('calf_circumference')} />
            <path d="M 168 448 L 199 448 L 191 535 L 173 535 Z" style={getRegionStyle('calf_circumference')} />
            <text x="117" y="492" textAnchor="middle" fontSize="8" fontWeight="600" fill={selectedId === 'calf_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Calf</text>
            <text x="183" y="492" textAnchor="middle" fontSize="8" fontWeight="600" fill={selectedId === 'calf_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Calf</text>
          </g>

          {/* ANKLES */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Ankle Circumference"
            onClick={() => onSelectRegion('ankle_circumference')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('ankle_circumference')}
            className="focus:outline-hidden"
          >
            <rect x="107" y="537" width="22" height="18" rx="3.5" style={getRegionStyle('ankle_circumference')} />
            <rect x="171" y="537" width="22" height="18" rx="3.5" style={getRegionStyle('ankle_circumference')} />
            <text x="118" y="549" textAnchor="middle" fontSize="6.5" fontWeight="600" fill={selectedId === 'ankle_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Ankle</text>
            <text x="182" y="549" textAnchor="middle" fontSize="6.5" fontWeight="600" fill={selectedId === 'ankle_circumference' ? '#ffffff' : '#334155'} pointerEvents="none">Ankle</text>
          </g>

          {/* FEET */}
          <path d="M 104 558 L 132 558 L 129 588 L 92 588 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
          <path d="M 168 558 L 196 558 L 208 588 L 171 588 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
        </svg>
      </div>

      {/* Legend Badge */}
      <div className="flex items-center gap-5 mt-4 py-1.5 px-3.5 bg-slate-100/80 rounded-full border border-slate-200/60 text-xs font-medium text-slate-600 shadow-2xs">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs" />
          <span>Saved</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-xs" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 border border-slate-400" />
          <span>Unrecorded</span>
        </div>
      </div>
    </div>
  );
}
