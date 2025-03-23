import { useEffect, useState } from "react";

interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  primaryColor?: string;
  secondaryColor?: string;
  label?: string;
  sublabel?: string;
  animated?: boolean;
  className?: string;
}

const CircularProgress = ({
  value,
  max = 100,
  size = 160,
  strokeWidth = 12,
  primaryColor = "#3366FF",
  secondaryColor = "#E2E8F0",
  label,
  sublabel,
  animated = true,
  className = "",
}: CircularProgressProps) => {
  const [progress, setProgress] = useState(0);
  
  // For animation
  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setProgress(value);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setProgress(value);
    }
  }, [value, animated]);
  
  // Calculate circle properties
  const radius = (size / 2) - (strokeWidth / 2);
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / max) * circumference;
  
  return (
    <div className={`relative w-[${size}px] h-[${size}px] ${className}`} style={{ width: size, height: size }}>
      <svg
        className="w-full h-full"
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={secondaryColor}
          strokeWidth={strokeWidth}
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={primaryColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={animated ? offset : circumference}
          transform={`rotate(-90, ${size/2}, ${size/2})`}
          style={{
            transition: animated ? "stroke-dashoffset 1.5s ease-out" : "none",
          }}
          className={animated ? "circle-progress" : ""}
        />
        
        {/* Center text */}
        {label && (
          <text
            x={size / 2}
            y={sublabel ? (size / 2) - 10 : size / 2}
            fontFamily="Inter, sans-serif"
            fontSize={size * 0.2}
            fontWeight="700"
            textAnchor="middle"
            fill="#1E293B"
          >
            {label}
          </text>
        )}
        
        {/* Sublabel text */}
        {sublabel && (
          <text
            x={size / 2}
            y={(size / 2) + 15}
            fontFamily="Inter, sans-serif"
            fontSize={size * 0.09}
            textAnchor="middle"
            fill="#64748B"
          >
            {sublabel}
          </text>
        )}
      </svg>
    </div>
  );
};

export default CircularProgress;
