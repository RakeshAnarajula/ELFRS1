import React from 'react'

export default function Logo({ color = 'currentColor', height = 38 }) {
  // Compute width proportionally (aspect ratio is 365/120 = 3.04)
  const width = height * 3.04

  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 365 120" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      {/* E1 */}
      <path 
        d="M 50,15 C 28,15 15,30 15,50 C 15,70 28,85 50,85 L 55,85 L 55,73 L 50,73 C 35,73 28,65 28,50 C 28,35 35,27 50,27 L 55,27 L 55,15 Z" 
        fill={color} 
      />
      <path 
        d="M 28,50 C 36,43 46,43 53,46 C 56,47 57,51 53,54 C 46,57 36,57 28,50 Z" 
        fill={color} 
      />
      
      {/* L */}
      <path 
        d="M 70,15 L 70,85 L 105,85 L 105,73 L 83,73 L 83,15 Z" 
        fill={color} 
      />
      
      {/* E2 */}
      <path 
        d="M 155,15 C 133,15 120,30 120,50 C 120,70 133,85 155,85 L 160,85 L 160,73 L 155,73 C 140,73 133,65 133,50 C 133,35 140,27 155,27 L 160,27 L 160,15 Z" 
        fill={color} 
      />
      <path 
        d="M 133,50 C 141,43 151,43 158,46 C 161,47 162,51 158,54 C 151,57 141,57 133,50 Z" 
        fill={color} 
      />
      
      {/* N */}
      <path 
        d="M 175,15 L 175,85 L 187,85 L 187,38 L 210,85 L 222,85 L 222,15 L 210,15 L 210,62 L 187,15 Z" 
        fill={color} 
      />
      
      {/* T */}
      <path 
        d="M 235,15 L 235,27 L 250,27 L 250,85 L 262,85 L 262,27 L 277,27 L 277,15 Z" 
        fill={color} 
      />
      
      {/* O */}
      <path 
        d="M 348,50 C 348,30 338,15 320,15 C 302,15 292,30 292,50 C 292,70 302,85 320,85 C 338,85 348,70 348,50 Z M 304,50 C 304,36 310,27 320,27 C 330,27 336,36 336,50 C 336,64 330,73 320,73 C 310,73 304,64 304,50 Z" 
        fill={color} 
      />

      {/* Subtitle: Your workday, in sync */}
      <text 
        x="182.5" 
        y="114" 
        textAnchor="middle" 
        fill={color} 
        fontSize="21" 
        fontWeight="600" 
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        letterSpacing="0.25"
      >
        Your workday, in sync
      </text>
    </svg>
  )
}
