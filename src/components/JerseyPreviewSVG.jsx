import { useId } from 'react';

export default function JerseyPreviewSVG({
  baseColor = '#141619',
  accentColor = '#FFD629',
  textColor = '#FFFFFF',
  pattern = 'solid',
  collar = 'crew',
  sleeve = 'half',
  view = 'front',
  playerName = 'JUUJEE',
  jerseyNumber = '10',
  crest = 'crown',
  className = 'w-full h-full',
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `jersey-body-clip-${uid}`;
  const shadeGradId = `jersey-shade-${uid}`;

  const isFullSleeve = sleeve === 'full';

  return (
    <svg
      viewBox="0 0 360 390"
      className={className}
      role="img"
      aria-label={`Custom ${view} jersey preview`}
    >
      <defs>
        {/* Silhouette clip-path for clean stripes, hoops & sashes */}
        <clipPath id={clipId}>
          {isFullSleeve ? (
            <path d="M126 42 L84 56 L22 184 L52 198 L98 118 L96 346 C140 356, 220 356, 264 346 L262 118 L308 198 L338 184 L276 56 L234 42 C214 58, 146 58, 126 42 Z" />
          ) : (
            <path d="M126 42 L78 58 L36 138 L78 160 L98 122 L96 346 C140 356, 220 356, 264 346 L262 122 L282 160 L324 138 L282 58 L234 42 C214 58, 146 58, 126 42 Z" />
          )}
        </clipPath>

        {/* Subtle athletic fabric shading for realistic 3D garment depth */}
        <linearGradient id={shadeGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.22" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="78%" stopColor="#000000" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.24" />
        </linearGradient>
      </defs>

      {/* Soft floor drop shadow */}
      <ellipse cx="180" cy="364" rx="92" ry="11" fill="#000000" fillOpacity="0.35" />

      {/* Main Garment Silhouette & Pattern Layer */}
      <g clipPath={`url(#${clipId})`}>
        <rect
          x="0"
          y="0"
          width="360"
          height="390"
          fill={baseColor}
          className="transition-colors duration-300"
        />

        {pattern === 'stripes' && (
          <g fill={accentColor} fillOpacity="0.92" className="transition-colors duration-300">
            <rect x="108" y="35" width="22" height="325" />
            <rect x="150" y="35" width="22" height="325" />
            <rect x="192" y="35" width="22" height="325" />
            <rect x="234" y="35" width="22" height="325" />
          </g>
        )}

        {pattern === 'sash' && (
          <polygon
            points="70,40 128,40 285,355 227,355"
            fill={accentColor}
            fillOpacity="0.92"
            className="transition-colors duration-300"
          />
        )}

        {pattern === 'hoops' && (
          <g fill={accentColor} fillOpacity="0.9" className="transition-colors duration-300">
            <rect x="20" y="102" width="320" height="24" />
            <rect x="20" y="168" width="320" height="24" />
            <rect x="20" y="234" width="320" height="24" />
            <rect x="20" y="300" width="320" height="24" />
          </g>
        )}

        {pattern === 'panels' && (
          <g fill={accentColor} className="transition-colors duration-300">
            <polygon points="75,52 132,38 118,118 35,142" fillOpacity="0.92" />
            <polygon points="285,52 228,38 242,118 325,142" fillOpacity="0.92" />
            <rect x="94" y="145" width="14" height="210" fillOpacity="0.88" />
            <rect x="252" y="145" width="14" height="210" fillOpacity="0.88" />
          </g>
        )}

        {/* Sleeve Cuff Trim */}
        {isFullSleeve ? (
          <g fill={accentColor} className="transition-colors duration-300">
            <polygon points="20,174 58,192 52,202 15,184" />
            <polygon points="340,174 302,192 308,202 345,184" />
          </g>
        ) : (
          <g fill={accentColor} className="transition-colors duration-300">
            <polygon points="32,128 84,154 78,165 27,139" />
            <polygon points="328,128 276,154 282,165 333,139" />
          </g>
        )}

        {/* Bottom Hem Stitch */}
        <path
          d="M96 340 C140 350, 220 350, 264 340"
          fill="none"
          stroke={accentColor}
          strokeOpacity="0.55"
          strokeWidth="2.5"
        />

        {/* Fabric Contour & Mesh Texture Shading */}
        <rect x="0" y="0" width="360" height="390" fill={`url(#${shadeGradId})`} />

        {/* Raglan Seam Lines */}
        <path
          d="M128 48 C118 82, 108 104, 98 122"
          fill="none"
          stroke="#000000"
          strokeOpacity="0.22"
          strokeWidth="1.8"
        />
        <path
          d="M232 48 C242 82, 252 104, 262 122"
          fill="none"
          stroke="#000000"
          strokeOpacity="0.22"
          strokeWidth="1.8"
        />
      </g>

      {/* Collar Construction */}
      {collar === 'vneck' && view === 'front' ? (
        <g>
          <path
            d="M128 42 L180 86 L232 42 C210 50, 150 50, 128 42 Z"
            fill="#0A0B0D"
            fillOpacity="0.72"
          />
          <path
            d="M126 42 L180 92 L234 42"
            fill="none"
            stroke={accentColor}
            strokeWidth="8"
            strokeLinejoin="round"
            className="transition-colors duration-300"
          />
        </g>
      ) : collar === 'polo' ? (
        <g>
          <path
            d="M128 42 C148 56, 212 56, 232 42 C212 34, 148 34, 128 42 Z"
            fill="#0A0B0D"
            fillOpacity="0.75"
          />
          {view === 'front' && (
            <>
              <polygon
                points="126,42 152,35 178,66 138,68"
                fill={accentColor}
                className="transition-colors duration-300"
              />
              <polygon
                points="234,42 208,35 182,66 222,68"
                fill={accentColor}
                className="transition-colors duration-300"
              />
              <rect
                x="174"
                y="62"
                width="12"
                height="34"
                rx="3"
                fill={accentColor}
                className="transition-colors duration-300"
              />
            </>
          )}
        </g>
      ) : (
        <g>
          <path
            d="M128 42 C148 64, 212 64, 232 42 C210 34, 150 34, 128 42 Z"
            fill="#0A0B0D"
            fillOpacity="0.7"
          />
          <path
            d={view === 'front' ? 'M126 42 C148 70, 212 70, 234 42' : 'M126 42 C148 56, 212 56, 234 42'}
            fill="none"
            stroke={accentColor}
            strokeWidth="8"
            strokeLinecap="round"
            className="transition-colors duration-300"
          />
        </g>
      )}

      {/* Front View: Crest + Front Chest Number */}
      {view === 'front' ? (
        <g>
          {crest !== 'none' && (
            <g transform="translate(212, 106)">
              <path
                d="M0 0 L22 0 L22 17 C22 25, 11 31, 11 31 C11 31, 0 25, 0 17 Z"
                fill={accentColor}
                stroke={textColor}
                strokeWidth="1.8"
              />
              {crest === 'crown' ? (
                <path
                  d="M4 19 L5 10 L9 14 L11 8 L13 14 L17 10 L18 19 Z"
                  fill={baseColor}
                />
              ) : (
                <text
                  x="11"
                  y="19"
                  textAnchor="middle"
                  fill={baseColor}
                  fontSize="12"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  J
                </text>
              )}
            </g>
          )}

          {/* Subtle Sponsor / Brand Bar or Front Number */}
          <text
            x="180"
            y="185"
            textAnchor="middle"
            fill={textColor}
            stroke="#000000"
            strokeOpacity="0.25"
            strokeWidth="1.2"
            fontSize="48"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            style={{ letterSpacing: '-0.02em' }}
          >
            {jerseyNumber || '10'}
          </text>
          <text
            x="180"
            y="214"
            textAnchor="middle"
            fill={textColor}
            fillOpacity="0.88"
            fontSize="11"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
            style={{ letterSpacing: '0.24em' }}
          >
            JUUJEE
          </text>
        </g>
      ) : (
        /* Back View: Player Name & Bold Number */
        <g>
          <text
            x="180"
            y="126"
            textAnchor="middle"
            fill={textColor}
            stroke="#000000"
            strokeOpacity="0.3"
            strokeWidth="1"
            fontSize={playerName.length > 9 ? '18' : '22'}
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            style={{ letterSpacing: '0.14em' }}
          >
            {(playerName || 'YOUR NAME').toUpperCase()}
          </text>

          <text
            x="180"
            y="246"
            textAnchor="middle"
            fill={textColor}
            stroke="#000000"
            strokeOpacity="0.3"
            strokeWidth="2"
            fontSize="112"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            style={{ letterSpacing: '-0.03em' }}
          >
            {jerseyNumber || '10'}
          </text>
        </g>
      )}
    </svg>
  );
}
