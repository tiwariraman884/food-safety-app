interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <svg
      className={`${sizes[size]} ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Gradient Definitions */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(210, 100%, 50%)" />
          <stop offset="50%" stopColor="hsl(280, 100%, 70%)" />
          <stop offset="100%" stopColor="hsl(142, 90%, 45%)" />
        </linearGradient>
        <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(340, 90%, 60%)" />
          <stop offset="100%" stopColor="hsl(0, 90%, 55%)" />
        </linearGradient>
      </defs>

      {/* Outer Circle with Gradient */}
      <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" opacity="0.1" />
      <circle cx="50" cy="50" r="48" stroke="url(#logoGradient)" strokeWidth="3" fill="none" />

      {/* Shield Shape (Food Safety) */}
      <path
        d="M50 15 L70 25 L70 45 Q70 65 50 80 Q30 65 30 45 L30 25 Z"
        fill="url(#logoGradient)"
        opacity="0.2"
      />
      <path
        d="M50 15 L70 25 L70 45 Q70 65 50 80 Q30 65 30 45 L30 25 Z"
        stroke="url(#logoGradient)"
        strokeWidth="2"
        fill="none"
      />

      {/* Heart Icon (Health) */}
      <path
        d="M50 65 L42 57 Q38 53 38 48 Q38 43 42 39 Q46 35 50 39 Q54 35 58 39 Q62 43 62 48 Q62 53 58 57 Z"
        fill="url(#heartGradient)"
      />

      {/* Fork and Spoon (Food) */}
      <g transform="translate(35, 30)">
        {/* Fork */}
        <path
          d="M5 0 L5 8 M3 0 L3 6 Q3 8 5 8 M7 0 L7 6 Q7 8 5 8 M5 8 L5 15"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <g transform="translate(55, 30)">
        {/* Spoon */}
        <ellipse cx="5" cy="3" rx="3" ry="4" fill="white" />
        <path d="M5 7 L5 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Plus Sign (Medical) */}
      <g transform="translate(48, 48)">
        <rect x="0" y="-6" width="4" height="12" fill="white" rx="1" />
        <rect x="-6" y="0" width="12" height="4" fill="white" rx="1" />
      </g>
    </svg>
  );
}
