import React from 'react';

/**
 * Interactive gender-neutral 2D Human Body Map SVG Component.
 * Supports Front and Back views.
 * Clickable regions highlight and call onSelectRegion(regionId).
 * Saved regions visually display a badge indicator.
 */
export default function BodyMap({
  view = 'front',
  selectedId,
  savedMeasurements = {},
  onSelectRegion
}) {
  // Check if a specific measurement ID is currently saved
  const isSaved = (id) => Boolean(savedMeasurements[id]);

  // Styling helper for SVG paths
  const getRegionStyle = (id) => {
    const isSel = selectedId === id;
    const hasData = isSaved(id);

    if (isSel) {
      return {
        fill: '#3b82f6', // subtle focus blue
        fillOpacity: 0.85,
        stroke: '#1d4ed8',
        strokeWidth: 2,
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      };
    }
    if (hasData) {
      return {
        fill: '#10b981', // saved status green
        fillOpacity: 0.5,
        stroke: '#059669',
        strokeWidth: 1.5,
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      };
    }
    return {
      fill: '#e7e5e4', // neutral stone-200
      fillOpacity: 0.7,
      stroke: '#a8a29e',
      strokeWidth: 1.2,
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    };
  };

  return (
    <div className="relative w-full max-w-[340px] mx-auto select-none flex flex-col items-center">
      <svg
        viewBox="0 0 300 620"
        className="w-full h-auto drop-shadow-xs"
        role="img"
        aria-label={`Interactive 2D Human Body Diagram - ${view === 'front' ? 'Front' : 'Back'} View`}
      >
        <defs>
          <filter id="soft-shadow" x="-5%" y="-5%" width="110%" height="110%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Global silhouette outline backdrop */}
        <g opacity="0.15">
          {/* Head & Neck silhouette */}
          <ellipse cx="150" cy="55" rx="32" ry="42" fill="#78716c" />
          <path d="M138 95 L138 120 L162 120 L162 95 Z" fill="#78716c" />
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
            className="hover:opacity-95"
          />
          <text x="150" y="59" textAnchor="middle" fontSize="10" fontWeight="600" fill="#292524" pointerEvents="none">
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
            d="M 137 94 L 163 94 L 167 122 L 133 122 Z"
            style={getRegionStyle('neck_circumference')}
            className="hover:opacity-95"
          />
          <text x="150" y="112" textAnchor="middle" fontSize="8" fontWeight="600" fill="#292524" pointerEvents="none">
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
            d="M 80 140 Q 150 125 220 140 L 210 160 Q 150 148 90 160 Z"
            style={getRegionStyle('shoulder_width')}
            className="hover:opacity-95"
          />
          <text x="150" y="152" textAnchor="middle" fontSize="8" fontWeight="600" fill="#292524" pointerEvents="none">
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
            d="M 94 163 Q 150 152 206 163 L 202 215 Q 150 218 98 215 Z"
            style={getRegionStyle('chest_circumference')}
            className="hover:opacity-95"
          />
          <text x="150" y="192" textAnchor="middle" fontSize="9" fontWeight="600" fill="#292524" pointerEvents="none">
            {view === 'front' ? 'Chest' : 'Upper Back / Chest'}
          </text>
        </g>

        {/* 5. TORSO LENGTH (Vertical line indicator / clickable bar) */}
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
            d="M 100 217 Q 150 220 200 217 L 195 260 Q 150 263 105 260 Z"
            style={getRegionStyle('waist_circumference')}
            className="hover:opacity-95"
          />
          <text x="150" y="242" textAnchor="middle" fontSize="9" fontWeight="600" fill="#292524" pointerEvents="none">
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
            d="M 104 262 Q 150 264 196 262 L 206 312 Q 150 316 94 312 Z"
            style={getRegionStyle('hip_circumference')}
            className="hover:opacity-95"
          />
          <text x="150" y="291" textAnchor="middle" fontSize="9" fontWeight="600" fill="#292524" pointerEvents="none">
            {view === 'front' ? 'Hips' : 'Hips / Glutes'}
          </text>
        </g>

        {/* ARMS - BICEP (Left and Right) */}
        <g
          tabIndex={0}
          role="button"
          aria-label="Bicep Circumference & Upper Arm Length"
          onClick={() => onSelectRegion('bicep_circumference')}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('bicep_circumference')}
          className="focus:outline-hidden"
        >
          {/* Left Bicep */}
          <path
            d="M 80 148 L 92 165 L 78 220 L 62 210 Z"
            style={getRegionStyle('bicep_circumference')}
          />
          {/* Right Bicep */}
          <path
            d="M 220 148 L 238 210 L 222 220 L 208 165 Z"
            style={getRegionStyle('bicep_circumference')}
          />
          <text x="68" y="188" textAnchor="middle" fontSize="7" fontWeight="600" fill="#292524" pointerEvents="none">
            Bicep
          </text>
          <text x="232" y="188" textAnchor="middle" fontSize="7" fontWeight="600" fill="#292524" pointerEvents="none">
            Bicep
          </text>
        </g>

        {/* ARMS - FOREARM (Left and Right) */}
        <g
          tabIndex={0}
          role="button"
          aria-label="Forearm Circumference & Length"
          onClick={() => onSelectRegion('forearm_circumference')}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('forearm_circumference')}
          className="focus:outline-hidden"
        >
          {/* Left Forearm */}
          <path
            d="M 62 212 L 78 222 L 67 282 L 53 275 Z"
            style={getRegionStyle('forearm_circumference')}
          />
          {/* Right Forearm */}
          <path
            d="M 238 212 L 247 275 L 233 282 L 222 222 Z"
            style={getRegionStyle('forearm_circumference')}
          />
          <text x="63" y="250" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#292524" pointerEvents="none">
            Forearm
          </text>
          <text x="237" y="250" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#292524" pointerEvents="none">
            Forearm
          </text>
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
          {/* Left Wrist */}
          <rect
            x="51"
            y="276"
            width="17"
            height="14"
            rx="3"
            style={getRegionStyle('wrist_circumference')}
          />
          {/* Right Wrist */}
          <rect
            x="232"
            y="276"
            width="17"
            height="14"
            rx="3"
            style={getRegionStyle('wrist_circumference')}
          />
        </g>

        {/* HANDS (Visual terminal) */}
        <path d="M 52 291 Q 48 315 58 322 Q 68 315 67 291 Z" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="1" />
        <path d="M 233 291 Q 232 315 242 322 Q 252 315 248 291 Z" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="1" />

        {/* THIGHS */}
        <g
          tabIndex={0}
          role="button"
          aria-label="Thigh Circumference"
          onClick={() => onSelectRegion('thigh_circumference')}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('thigh_circumference')}
          className="focus:outline-hidden"
        >
          {/* Left Thigh */}
          <path
            d="M 96 315 L 145 318 L 138 430 L 98 425 Z"
            style={getRegionStyle('thigh_circumference')}
          />
          {/* Right Thigh */}
          <path
            d="M 155 318 L 204 315 L 202 425 L 162 430 Z"
            style={getRegionStyle('thigh_circumference')}
          />
          <text x="117" y="375" textAnchor="middle" fontSize="8" fontWeight="600" fill="#292524" pointerEvents="none">
            Thigh
          </text>
          <text x="183" y="375" textAnchor="middle" fontSize="8" fontWeight="600" fill="#292524" pointerEvents="none">
            Thigh
          </text>
        </g>

        {/* KNEES (Neutral separator) */}
        <circle cx="118" cy="437" r="11" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="1" />
        <circle cx="182" cy="437" r="11" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="1" />

        {/* CALVES */}
        <g
          tabIndex={0}
          role="button"
          aria-label="Calf Circumference"
          onClick={() => onSelectRegion('calf_circumference')}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectRegion('calf_circumference')}
          className="focus:outline-hidden"
        >
          {/* Left Calf */}
          <path
            d="M 103 448 L 133 448 L 128 535 L 110 535 Z"
            style={getRegionStyle('calf_circumference')}
          />
          {/* Right Calf */}
          <path
            d="M 167 448 L 197 448 L 190 535 L 172 535 Z"
            style={getRegionStyle('calf_circumference')}
          />
          <text x="118" y="492" textAnchor="middle" fontSize="8" fontWeight="600" fill="#292524" pointerEvents="none">
            Calf
          </text>
          <text x="182" y="492" textAnchor="middle" fontSize="8" fontWeight="600" fill="#292524" pointerEvents="none">
            Calf
          </text>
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
          {/* Left Ankle */}
          <rect
            x="108"
            y="537"
            width="22"
            height="18"
            rx="3"
            style={getRegionStyle('ankle_circumference')}
          />
          {/* Right Ankle */}
          <rect
            x="170"
            y="537"
            width="22"
            height="18"
            rx="3"
            style={getRegionStyle('ankle_circumference')}
          />
          <text x="119" y="549" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#292524" pointerEvents="none">
            Ankle
          </text>
          <text x="181" y="549" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#292524" pointerEvents="none">
            Ankle
          </text>
        </g>

        {/* FEET */}
        <path d="M 105 558 L 133 558 L 130 588 L 94 588 Z" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="1" />
        <path d="M 167 558 L 195 558 L 206 588 L 170 588 Z" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="1" />
      </svg>

      <div className="flex items-center gap-4 mt-3 text-xs text-stone-600">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-emerald-500/50 border border-emerald-600 inline-block" />
          <span>Saved</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-blue-500/80 border border-blue-700 inline-block" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-stone-200 border border-stone-400 inline-block" />
          <span>Missing</span>
        </div>
      </div>
    </div>
  );
}
