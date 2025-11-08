export function OxyLifeLogo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle */}
      <circle cx="50" cy="50" r="48" fill="white" fillOpacity="0.2" />
      
      {/* Leaf shape */}
      <path
        d="M50 20C50 20 35 25 30 40C25 55 28 70 40 78C45 81 50 82 50 82C50 82 55 81 60 78C72 70 75 55 70 40C65 25 50 20 50 20Z"
        fill="white"
        fillOpacity="0.95"
      />
      
      {/* Leaf vein */}
      <path
        d="M50 22L50 80"
        stroke="#059669"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      
      {/* Side veins */}
      <path
        d="M50 35C45 38 42 42 40 45"
        stroke="#059669"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M50 35C55 38 58 42 60 45"
        stroke="#059669"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M50 50C45 52 42 55 40 58"
        stroke="#059669"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M50 50C55 52 58 55 60 58"
        stroke="#059669"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      
      {/* O₂ molecules - first oxygen atom */}
      <circle cx="65" cy="28" r="6" fill="#10b981" opacity="0.9" />
      <text
        x="65"
        y="31"
        fontSize="8"
        fontWeight="bold"
        fill="white"
        textAnchor="middle"
      >
        O
      </text>
      
      {/* O₂ molecules - second oxygen atom */}
      <circle cx="78" cy="28" r="5" fill="#10b981" opacity="0.8" />
      <text
        x="78"
        y="30.5"
        fontSize="7"
        fontWeight="bold"
        fill="white"
        textAnchor="middle"
      >
        O
      </text>
      
      {/* Connection line between O atoms */}
      <line
        x1="71"
        y1="28"
        x2="73"
        y2="28"
        stroke="white"
        strokeWidth="2"
      />
      
      {/* Small bubbles rising */}
      <circle cx="68" cy="42" r="3" fill="#34d399" opacity="0.6" />
      <circle cx="75" cy="38" r="2.5" fill="#34d399" opacity="0.5" />
      <circle cx="72" cy="48" r="2" fill="#34d399" opacity="0.4" />
    </svg>
  );
}
