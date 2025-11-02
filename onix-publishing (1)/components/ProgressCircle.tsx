import React from 'react';

interface ProgressCircleProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}

const ProgressCircle: React.FC<ProgressCircleProps> = ({
  percentage,
  size = 80,
  strokeWidth = 8,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Clamping percentage between 0 and 100 for the visual animation
  const clampedPercentage = Math.min(100, percentage);
  const offset = circumference - (clampedPercentage / 100) * circumference;

  let colorClass = 'text-yellow-400';
  if (Math.abs(percentage - 100) < 0.01) {
    colorClass = 'text-green-400';
  } else if (percentage > 100) {
    colorClass = 'text-red-400';
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        className="w-full h-full transform -rotate-90"
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Background Circle */}
        <circle
          className="text-gray-600"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Progress Arc */}
        <circle
          className={`${colorClass} transition-all duration-500 ease-in-out`}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset,
          }}
        />
      </svg>
      <div
        className={`absolute inset-0 flex items-center justify-center text-xl font-bold ${colorClass}`}
      >
        {percentage.toFixed(1)}%
      </div>
    </div>
  );
};

export default ProgressCircle;
