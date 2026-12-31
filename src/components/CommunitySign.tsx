import React from 'react';

interface CommunitySignProps {
  signKey: string;
  className?: string;
}

interface SignSpec {
  kind: 'prohibit' | 'info' | 'warning' | 'promo' | 'green';
  icon: string;
  headline: string;
  subline?: string;
}

const SIGN_SPECS: Record<string, SignSpec> = {
  // Unit 1
  switch_off_lights: {
    kind: 'info',
    icon: '💡',
    headline: 'TURN SWITCH OFF',
    subline: 'WHEN NOT IN USE',
  },
  no_pick_flowers: {
    kind: 'prohibit',
    icon: '🌸',
    headline: 'DO NOT PICK',
    subline: 'THE FLOWERS',
  },
  open_24_7: {
    kind: 'promo',
    icon: '🕒',
    headline: 'OPEN 24/7',
    subline: 'EVERY DAY',
  },
  wash_hands: {
    kind: 'info',
    icon: '🧼',
    headline: 'PLEASE WASH',
    subline: 'YOUR HANDS',
  },
  // Unit 2
  recycling: {
    kind: 'green',
    icon: '♻️',
    headline: 'PLEASE RECYCLE',
    subline: 'BOTTLES & PAPER',
  },
  no_stopping: {
    kind: 'prohibit',
    icon: '🚗',
    headline: 'NO STOPPING',
    subline: 'KEEP GATE CLEAR',
  },
  dont_waste_water: {
    kind: 'info',
    icon: '🚰',
    headline: 'SAVE WATER',
    subline: 'TURN OFF THE TAP',
  },
  no_walk_grass: {
    kind: 'prohibit',
    icon: '🌿',
    headline: 'KEEP OFF',
    subline: 'THE GRASS',
  },
  // Unit 3
  no_horn: {
    kind: 'prohibit',
    icon: '📣',
    headline: 'NO HONKING',
    subline: 'QUIET ZONE',
  },
  emergency_exit: {
    kind: 'green',
    icon: '🏃',
    headline: 'EMERGENCY EXIT',
    subline: 'THIS WAY →',
  },
  car_parking: {
    kind: 'info',
    icon: '🅿️',
    headline: 'CAR PARKING',
    subline: 'VISITORS AREA',
  },
  no_skateboarding: {
    kind: 'prohibit',
    icon: '🛹',
    headline: 'NO SKATEBOARDING',
    subline: 'IN THIS PARK',
  },
  // Unit 4
  opening_hours: {
    kind: 'info',
    icon: '🕗',
    headline: 'OPENING HOURS',
    subline: '8:00 - 16:00',
  },
  service_24h: {
    kind: 'info',
    icon: '🏥',
    headline: '24 HOUR SERVICE',
    subline: 'DAY & NIGHT',
  },
  reduced_speed: {
    kind: 'warning',
    icon: '30',
    headline: 'REDUCED SPEED',
    subline: 'AHEAD — SLOW DOWN',
  },
  camera_area: {
    kind: 'warning',
    icon: '📹',
    headline: 'CCTV CAMERAS',
    subline: 'IN OPERATION',
  },
  // Unit 5
  sale_50_off: {
    kind: 'promo',
    icon: '🏷️',
    headline: 'ONLY TODAY',
    subline: '50% OFF',
  },
  takeaway_only: {
    kind: 'green',
    icon: '🥡',
    headline: 'OPEN FOR',
    subline: 'TAKEAWAY ONLY',
  },
  pedestrian_crossing: {
    kind: 'info',
    icon: '🚶',
    headline: 'PEDESTRIAN',
    subline: 'CROSSING',
  },
  wild_animals: {
    kind: 'warning',
    icon: '🦌',
    headline: 'CAUTION',
    subline: 'WILD ANIMALS',
  },
  // Unit 6
  no_parking: {
    kind: 'prohibit',
    icon: 'P',
    headline: 'NO PARKING',
    subline: 'TOW-AWAY ZONE',
  },
  no_smoking: {
    kind: 'prohibit',
    icon: '🚬',
    headline: 'NO SMOKING',
    subline: 'THANK YOU',
  },
  no_littering: {
    kind: 'prohibit',
    icon: '🗑️',
    headline: 'NO LITTERING',
    subline: 'KEEP CLEAN',
  },
  dont_touch: {
    kind: 'prohibit',
    icon: '✋',
    headline: 'DO NOT TOUCH',
    subline: 'FRAGILE DISPLAY',
  },
};

export const CommunitySign: React.FC<CommunitySignProps> = ({ signKey, className = '' }) => {
  const spec = SIGN_SPECS[signKey] ?? {
    kind: 'info',
    icon: 'ℹ️',
    headline: 'NOTICE',
    subline: 'COMMUNITY SIGN',
  };

  const palette = {
    prohibit: { outer: '#DC2626', bg: '#FFFFFF', text: '#991B1B', bar: '#DC2626' },
    info: { outer: '#0284C7', bg: '#F0F9FF', text: '#0C4A6E', bar: '#0284C7' },
    warning: { outer: '#D97706', bg: '#FEF9C3', text: '#78350F', bar: '#F59E0B' },
    promo: { outer: '#E11D48', bg: '#FFF1F2', text: '#9F1239', bar: '#E11D48' },
    green: { outer: '#059669', bg: '#ECFDF5', text: '#065F46', bar: '#059669' },
  }[spec.kind];

  return (
    <div className={`w-full max-w-[230px] mx-auto select-none ${className}`}>
      <svg
        viewBox="0 0 220 154"
        className="w-full h-auto block rounded-xl shadow-xs"
        role="img"
        aria-label={`${spec.headline} ${spec.subline ?? ''}`}
      >
        {/* Outer sign board */}
        <rect x="4" y="4" width="212" height="146" rx="14" fill={palette.bg} stroke={palette.outer} strokeWidth="5" />

        {/* Symbol Badge */}
        {spec.kind === 'prohibit' ? (
          <g>
            <circle cx="110" cy="54" r="32" fill="#FFFFFF" stroke="#DC2626" strokeWidth="6" />
            <text
              x="110"
              y="66"
              textAnchor="middle"
              fontSize={spec.icon.length === 1 ? '32' : '30'}
              fontWeight="800"
              fill="#0F172A"
            >
              {spec.icon}
            </text>
            <line x1="87" y1="31" x2="133" y2="77" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          </g>
        ) : spec.kind === 'warning' ? (
          <g>
            <polygon
              points="110,16 148,82 72,82"
              fill="#FDE047"
              stroke="#B45309"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <text
              x="110"
              y="70"
              textAnchor="middle"
              fontSize={spec.icon === '30' ? '22' : '26'}
              fontWeight="800"
              fill="#1E293B"
            >
              {spec.icon}
            </text>
          </g>
        ) : (
          <g>
            <circle cx="110" cy="52" r="30" fill="#FFFFFF" stroke={palette.outer} strokeWidth="3.5" />
            <text x="110" y="63" textAnchor="middle" fontSize="32">
              {spec.icon}
            </text>
          </g>
        )}

        {/* Sign Text Plate */}
        <rect x="16" y="94" width="188" height="44" rx="8" fill={palette.bar} />
        <text
          x="110"
          y={spec.subline ? '113' : '121'}
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="800"
          fill="#FFFFFF"
          letterSpacing="0.5"
          fontFamily="system-ui, sans-serif"
        >
          {spec.headline}
        </text>
        {spec.subline && (
          <text
            x="110"
            y="130"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#FFFFFF"
            opacity="0.94"
            letterSpacing="0.4"
            fontFamily="system-ui, sans-serif"
          >
            {spec.subline}
          </text>
        )}
      </svg>
    </div>
  );
};
