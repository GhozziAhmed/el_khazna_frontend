import React from 'react';

interface AvatarInitialSVGProps {
  initial: string;
  bgColor?: string;
  textColor?: string;
  size?: number;
}

/**
 * Renders a perfectly centered initial inside a circle using SVG text elements.
 * This bypasses CSS typographic baseline issues.
 */
const AvatarInitialSVG: React.FC<AvatarInitialSVGProps> = ({
  initial,
  bgColor = '#BEE3F8', // Tailwind blue-200 equivalent
  textColor = '#3182CE', // Tailwind blue-600 equivalent
  size = 44, // Equivalent to size-11 (44px)
}) => {
  // SVG Text anchor properties for perfect centering:
  // x="50%" and dominant-baseline="central" or dy=".35em" ensure vertical center
  
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" // Use a fixed 100x100 viewport for simple scaling
      className="rounded-full" // Apply Tailwind rounded-full
    >
      {/* Background Circle */}
      <circle cx="50" cy="50" r="50" fill={bgColor} />

      {/* Centered Initial Text */}
      <text
        x="50%" // Horizontal center
        y="50%" // Vertical center
        // dominant-baseline centers the text visually (better than CSS align-items)
        dominantBaseline="central" 
        textAnchor="middle" // Horizontal alignment (center)
        fontSize="50" // Adjusted for the 100x100 viewBox
        fontWeight="400"
        fontFamily="sans-serif" // Match system font
        fill={textColor}
      >
        {initial}
      </text>
    </svg>
  );
};

export default AvatarInitialSVG;