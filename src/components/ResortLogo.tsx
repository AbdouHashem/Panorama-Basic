interface ResortLogoProps {
  variant?: 'navy' | 'white';
  iconOnly?: boolean;
  className?: string;
}

export function ResortLogo({ variant = 'navy', iconOnly = false, className = '' }: ResortLogoProps) {
  const isWhite = variant === 'white';
  const primary = isWhite ? '#FFFFFF' : '#1B2B66';
  const accent = isWhite ? '#EAF2FB' : '#1F3FB8';

  return (
    <svg
      viewBox={iconOnly ? '168 0 44 44' : '0 0 212 44'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="New Panorama Resort — نيو بانوراما ريزورت"
      className={className}
    >
      {/* Circular emblem inspired by the resort's signature dome/P mark */}
      <circle cx="190" cy="22" r="18" fill={accent} />
      <path
        d="M185.5 31.5V14.5H192.5C196.1 14.5 198.5 16.7 198.5 20.1C198.5 23.5 196.1 25.8 192.5 25.8H188.6"
        stroke={isWhite ? '#1B2B66' : '#FFFFFF'}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M179 26.5C184.5 22.8 192.5 20.4 201 20.5"
        stroke={isWhite ? '#1B2B66' : '#FFFFFF'}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.85"
      />

      {!iconOnly && (
        <>
          {/* Graphic wordmark lockup */}
          <text
            x="162"
            y="20"
            textAnchor="end"
            fill={primary}
            fontFamily="Alexandria, system-ui, sans-serif"
            fontSize="15.5"
            fontWeight="700"
          >
            نيو بانوراما ريزورت
          </text>
          <text
            x="162"
            y="34"
            textAnchor="end"
            fill={isWhite ? '#DCE5F3' : '#4A5A8F'}
            fontFamily="Alexandria, system-ui, sans-serif"
            fontSize="9.5"
            fontWeight="500"
          >
            NEW PANORAMA RESORT
          </text>
        </>
      )}
    </svg>
  );
}
