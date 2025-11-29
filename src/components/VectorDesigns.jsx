import React from 'react'

// Decorative SVG Vector Designs
export const WaveTop = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" fill="currentColor"/>
  </svg>
)

export const WaveBottom = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <path d="M0,64L48,58.7C96,53,192,43,288,48C384,53,480,75,576,80C672,85,768,75,864,69.3C960,64,1056,64,1152,69.3C1248,75,1344,85,1392,90.7L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="currentColor"/>
  </svg>
)

export const CirclePattern = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="20" r="2" fill="currentColor" opacity="0.3"/>
      </pattern>
    </defs>
    <rect width="200" height="200" fill="url(#circles)"/>
  </svg>
)

export const BlobShape1 = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.8C64.8,56.4,53.8,69,39.9,76.4C26,83.8,9.2,86,-7.3,86.2C-23.8,86.4,-47.6,84.6,-63.2,75.4C-78.8,66.2,-86.2,49.6,-89.8,32.8C-93.4,16,-93.2,-1,-87.8,-16.4C-82.4,-31.8,-71.8,-45.6,-58.8,-53.2C-45.8,-60.8,-30.4,-62.2,-15.8,-65.4C-1.2,-68.6,12.6,-73.6,26.8,-76.4C41,-79.2,55.6,-79.8,44.7,-76.4Z" transform="translate(100 100)"/>
  </svg>
)

export const BlobShape2 = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d="M39.5,-65.4C51.4,-58.5,61.4,-47.3,68.6,-34.2C75.8,-21.1,80.2,-6.1,79.8,9.1C79.4,24.3,74.2,39.7,65.3,52.4C56.4,65.1,43.8,75.1,29.4,79.8C15,84.5,-1.2,83.9,-16.8,79.4C-32.4,74.9,-47.4,66.5,-58.9,54.4C-70.4,42.3,-78.4,26.5,-81.2,9.7C-84,-7.1,-81.6,-24.9,-74.3,-40.2C-67,-55.5,-54.8,-68.3,-40.8,-74.4C-26.8,-80.5,-10.9,-79.9,2.3,-83.8C15.5,-87.7,27.6,-72.3,39.5,-65.4Z" transform="translate(100 100)"/>
  </svg>
)

export const DotsPattern = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="30" cy="10" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="50" cy="10" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="70" cy="10" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="90" cy="10" r="3" fill="currentColor" opacity="0.2"/>
    
    <circle cx="10" cy="30" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="30" cy="30" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="50" cy="30" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="70" cy="30" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="90" cy="30" r="3" fill="currentColor" opacity="0.3"/>
    
    <circle cx="10" cy="50" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="30" cy="50" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="50" cy="50" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="70" cy="50" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="90" cy="50" r="3" fill="currentColor" opacity="0.2"/>
    
    <circle cx="10" cy="70" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="30" cy="70" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="50" cy="70" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="70" cy="70" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="90" cy="70" r="3" fill="currentColor" opacity="0.3"/>
    
    <circle cx="10" cy="90" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="30" cy="90" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="50" cy="90" r="3" fill="currentColor" opacity="0.2"/>
    <circle cx="70" cy="90" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="90" cy="90" r="3" fill="currentColor" opacity="0.2"/>
  </svg>
)

export const FoodIllustration = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    {/* Plate */}
    <ellipse cx="100" cy="140" rx="70" ry="15" fill="currentColor" opacity="0.1"/>
    <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.2"/>
    
    {/* Food elements */}
    <circle cx="100" cy="90" r="25" fill="currentColor" opacity="0.15"/>
    <circle cx="85" cy="100" r="15" fill="currentColor" opacity="0.2"/>
    <circle cx="115" cy="100" r="15" fill="currentColor" opacity="0.2"/>
    
    {/* Garnish */}
    <path d="M100,60 Q90,70 100,80 Q110,70 100,60" fill="currentColor" opacity="0.15"/>
  </svg>
)

export const GeometricPattern = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="geometric" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
        <rect x="0" y="0" width="25" height="25" fill="currentColor" opacity="0.05"/>
        <rect x="25" y="25" width="25" height="25" fill="currentColor" opacity="0.05"/>
      </pattern>
    </defs>
    <rect width="200" height="200" fill="url(#geometric)"/>
  </svg>
)

export const CurvedLine = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 500 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <path d="M0,50 Q125,20 250,50 T500,50" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.3"/>
    <path d="M0,60 Q125,30 250,60 T500,60" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.2"/>
  </svg>
)
