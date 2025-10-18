import React from 'react';
import { motion } from 'framer-motion';

const AvatarDisplay = ({ avatar, size = 'md', animated = true, className = '' }) => {
  const sizes = {
    xs: { container: 'w-8 h-8', face: 32 },
    sm: { container: 'w-10 h-10', face: 40 },
    md: { container: 'w-12 h-12', face: 48 },
    lg: { container: 'w-16 h-16', face: 64 },
    xl: { container: 'w-24 h-24', face: 96 }
  };

  const config = sizes[size];

  // Skin tone colors
  const skinTones = {
    'light': '#FFE0BD',
    'medium-light': '#F1C27D',
    'medium': '#E0AC69',
    'medium-dark': '#C68642',
    'dark': '#8D5524',
    'deep': '#5C3317'
  };

  // Hair colors
  const hairColors = {
    'black': '#000000',
    'brown': '#4A2511',
    'blonde': '#F5E050',
    'red': '#D84315',
    'gray': '#9E9E9E',
    'white': '#F5F5F5',
    'blue': '#2196F3',
    'pink': '#E91E63',
    'purple': '#9C27B0',
    'green': '#4CAF50'
  };

  const skinColor = avatar?.skin_tone ? skinTones[avatar.skin_tone] : skinTones['medium'];
  const hairColor = avatar?.hair_color ? hairColors[avatar.hair_color] : hairColors['brown'];
  const gender = avatar?.gender || 'male';
  
  const Component = animated ? motion.div : 'div';
  const animationProps = animated ? {
    whileHover: { scale: 1.1, rotate: 5 },
    whileTap: { scale: 0.95 }
  } : {};

  // Face shape path data - slightly different for female
  const faceShapes = {
    round: gender === 'female' 
      ? 'M24 4C13.5 4 5 12.5 5 23C5 33.5 13.5 42 24 42C34.5 42 43 33.5 43 23C43 12.5 34.5 4 24 4Z'
      : 'M24 4C13.5 4 5 12.5 5 23C5 33.5 13.5 42 24 42C34.5 42 43 33.5 43 23C43 12.5 34.5 4 24 4Z',
    oval: gender === 'female'
      ? 'M24 2C14 2 6 11 6 22C6 33 14 42 24 42C34 42 42 33 42 22C42 11 34 2 24 2Z'
      : 'M24 3C14 3 6 11.5 6 22C6 32.5 14 41 24 41C34 41 42 32.5 42 22C42 11.5 34 3 24 3Z',
    square: 'M8 8C8 6 10 4 12 4H36C38 4 40 6 40 8V38C40 40 38 42 36 42H12C10 42 8 40 8 38V8Z',
    heart: 'M24 42C34 42 42 35 42 24C42 16 38 8 32 5C28 3 24 4 24 4C24 4 20 3 16 5C10 8 6 16 6 24C6 35 14 42 24 42Z',
    diamond: 'M24 4L8 20L24 40L40 20L24 4Z'
  };

  // Hairstyle components - including female styles
  const getHairstyle = () => {
    const style = avatar?.hairstyle || 'short';
    
    const hairstyles = {
      bald: null,
      short: (
        <path
          d="M12 10C12 6 16 3 24 3C32 3 36 6 36 10C36 12 35 14 34 15"
          fill={hairColor}
          stroke={hairColor}
          strokeWidth="2"
        />
      ),
      medium: (
        <path
          d="M10 8C10 4 14 1 24 1C34 1 38 4 38 8C38 12 36 16 34 18L32 20"
          fill={hairColor}
          stroke={hairColor}
          strokeWidth="2"
        />
      ),
      long: (
        <>
          <path
            d="M8 10C8 4 14 1 24 1C34 1 40 4 40 10C40 16 38 20 36 24L34 30L32 36"
            fill={hairColor}
            stroke={hairColor}
            strokeWidth="2"
          />
          <path
            d="M12 30C14 34 18 38 24 38C30 38 34 34 36 30"
            fill={hairColor}
            stroke={hairColor}
            strokeWidth="2"
          />
        </>
      ),
      curly: (
        <>
          <circle cx="14" cy="8" r="4" fill={hairColor} />
          <circle cx="20" cy="6" r="4" fill={hairColor} />
          <circle cx="24" cy="4" r="4" fill={hairColor} />
          <circle cx="28" cy="6" r="4" fill={hairColor} />
          <circle cx="34" cy="8" r="4" fill={hairColor} />
        </>
      ),
      wavy: (
        <path
          d="M10 10C10 6 14 2 24 2C34 2 38 6 38 10C38 12 37 14 36 16C34 18 32 19 30 20"
          fill={hairColor}
          stroke={hairColor}
          strokeWidth="2"
        />
      ),
      buzz: (
        <path
          d="M14 12C14 8 18 5 24 5C30 5 34 8 34 12"
          fill={hairColor}
          stroke={hairColor}
          strokeWidth="1.5"
        />
      ),
      afro: (
        <>
          <circle cx="24" cy="12" r="12" fill={hairColor} />
          <circle cx="14" cy="14" r="8" fill={hairColor} />
          <circle cx="34" cy="14" r="8" fill={hairColor} />
        </>
      ),
      ponytail: (
        <>
          <path
            d="M10 10C10 6 14 2 24 2C34 2 38 6 38 10C38 12 37 14 36 16"
            fill={hairColor}
            stroke={hairColor}
            strokeWidth="2"
          />
          <ellipse cx="24" cy="20" rx="6" ry="12" fill={hairColor} />
        </>
      ),
      bun: (
        <>
          <path
            d="M12 12C12 8 16 4 24 4C32 4 36 8 36 12"
            fill={hairColor}
            stroke={hairColor}
            strokeWidth="2"
          />
          <circle cx="24" cy="8" r="6" fill={hairColor} />
        </>
      )
    };

    return hairstyles[style];
  };

  // Expression - eyes and mouth (slightly softer for female)
  const getExpression = () => {
    const expr = avatar?.expression || 'smile';
    const eyeSize = gender === 'female' ? 2.5 : 2;
    
    const expressions = {
      smile: {
        eyes: (
          <>
            <circle cx="18" cy="22" r={eyeSize} fill="#000" />
            <circle cx="30" cy="22" r={eyeSize} fill="#000" />
            {gender === 'female' && (
              <>
                <path d="M16 20C17 19 19 19 20 20" stroke="#000" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <path d="M28 20C29 19 31 19 32 20" stroke="#000" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </>
            )}
          </>
        ),
        mouth: (
          <path
            d="M16 28C18 32 22 34 24 34C26 34 30 32 32 28"
            stroke="#000"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        )
      },
      happy: {
        eyes: (
          <>
            <path d="M15 20C16 19 19 19 20 20" stroke="#000" strokeWidth="2" fill="none" />
            <path d="M28 20C29 19 32 19 33 20" stroke="#000" strokeWidth="2" fill="none" />
          </>
        ),
        mouth: (
          <path
            d="M14 28C16 34 20 36 24 36C28 36 32 34 34 28"
            stroke="#000"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        )
      },
      cool: {
        eyes: (
          <>
            <rect x="14" y="20" width="8" height="4" fill="#000" rx="2" />
            <rect x="26" y="20" width="8" height="4" fill="#000" rx="2" />
          </>
        ),
        mouth: (
          <line x1="18" y1="30" x2="30" y2="30" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        )
      },
      wink: {
        eyes: (
          <>
            <circle cx="18" cy="22" r={eyeSize} fill="#000" />
            <line x1="27" y1="22" x2="33" y2="22" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          </>
        ),
        mouth: (
          <path
            d="M16 28C18 31 22 33 24 33C26 33 30 31 32 28"
            stroke="#000"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        )
      },
      laugh: {
        eyes: (
          <>
            <path d="M15 22C16 20 19 20 20 22" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M28 22C29 20 32 20 33 22" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        ),
        mouth: (
          <path
            d="M12 26C14 34 18 38 24 38C30 38 34 34 36 26"
            stroke="#000"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        )
      },
      love: {
        eyes: (
          <>
            <text x="14" y="24" fontSize="6" fill="#FF1744">♥</text>
            <text x="28" y="24" fontSize="6" fill="#FF1744">♥</text>
          </>
        ),
        mouth: (
          <path
            d="M16 28C18 32 22 34 24 34C26 34 30 32 32 28"
            stroke="#000"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        )
      },
      think: {
        eyes: (
          <>
            <circle cx="18" cy="22" r={eyeSize} fill="#000" />
            <circle cx="30" cy="22" r={eyeSize} fill="#000" />
          </>
        ),
        mouth: (
          <line x1="18" y1="32" x2="28" y2="31" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        )
      },
      excited: {
        eyes: (
          <>
            <circle cx="18" cy="22" r="3" fill="#000" />
            <circle cx="30" cy="22" r="3" fill="#000" />
            <circle cx="18" cy="21" r="1" fill="#FFF" />
            <circle cx="30" cy="21" r="1" fill="#FFF" />
          </>
        ),
        mouth: (
          <ellipse cx="24" cy="32" rx="6" ry="4" fill="#000" />
        )
      }
    };

    return expressions[expr] || expressions.smile;
  };

  // Facial hair - only show if not female
  const getFacialHair = () => {
    if (gender === 'female') return null;
    
    const facial = avatar?.facial_hair || 'none';
    
    const facialHairs = {
      none: null,
      stubble: (
        <path
          d="M14 32C16 36 20 38 24 38C28 38 32 36 34 32"
          stroke="#000"
          strokeWidth="1"
          fill="none"
          opacity="0.3"
        />
      ),
      beard: (
        <path
          d="M12 30C12 34 14 40 24 40C34 40 36 34 36 30L34 32C32 36 28 38 24 38C20 38 16 36 14 32L12 30Z"
          fill="#000"
          opacity="0.8"
        />
      ),
      goatee: (
        <path
          d="M20 34C20 36 22 38 24 38C26 38 28 36 28 34L26 32C25 33 23 33 22 32L20 34Z"
          fill="#000"
          opacity="0.8"
        />
      ),
      mustache: (
        <path
          d="M16 28C18 30 22 30 24 30C26 30 30 30 32 28"
          stroke="#000"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.8"
        />
      ),
      full_beard: (
        <>
          <path
            d="M10 26C10 32 12 42 24 42C36 42 38 32 38 26L36 28C34 36 30 40 24 40C18 40 14 36 12 28L10 26Z"
            fill="#000"
            opacity="0.8"
          />
          <path
            d="M16 26C18 28 22 28 24 28C26 28 30 28 32 26"
            stroke="#000"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )
    };

    return facialHairs[facial];
  };

  // Accessories
  const getAccessories = () => {
    const accessory = avatar?.accessories || 'none';
    
    const accessories = {
      none: null,
      glasses: (
        <>
          <rect x="12" y="20" width="10" height="8" rx="2" fill="none" stroke="#000" strokeWidth="2" />
          <rect x="26" y="20" width="10" height="8" rx="2" fill="none" stroke="#000" strokeWidth="2" />
          <line x1="22" y1="24" x2="26" y2="24" stroke="#000" strokeWidth="2" />
        </>
      ),
      sunglasses: (
        <>
          <rect x="12" y="20" width="10" height="8" rx="2" fill="#000" opacity="0.8" />
          <rect x="26" y="20" width="10" height="8" rx="2" fill="#000" opacity="0.8" />
          <line x1="22" y1="24" x2="26" y2="24" stroke="#000" strokeWidth="2" />
        </>
      ),
      hat: (
        <path
          d="M8 12C8 8 12 4 24 4C36 4 40 8 40 12L38 14H10L8 12Z"
          fill="#4A5568"
          stroke="#2D3748"
          strokeWidth="1"
        />
      ),
      cap: (
        <path
          d="M10 10C10 6 14 2 24 2C34 2 38 6 38 10L40 12L8 12L10 10Z"
          fill="#E53E3E"
          stroke="#C53030"
          strokeWidth="1"
        />
      ),
      headband: (
        <rect x="10" y="14" width="28" height="4" rx="2" fill="#9F7AEA" />
      ),
      earrings: (
        <>
          <circle cx="10" cy="26" r="2" fill="#FFD700" stroke="#FFA500" strokeWidth="1" />
          <circle cx="38" cy="26" r="2" fill="#FFD700" stroke="#FFA500" strokeWidth="1" />
        </>
      ),
      necklace: (
        <ellipse cx="24" cy="40" rx="8" ry="2" fill="#FFD700" stroke="#FFA500" strokeWidth="1" />
      )
    };

    return accessories[accessory];
  };

  const faceShape = avatar?.face_shape || 'round';
  const expression = getExpression();

  return (
    <Component
      {...animationProps}
      className={`${config.container} rounded-full flex items-center justify-center border-3 border-white shadow-lg relative overflow-hidden ${className}`}
      style={{ backgroundColor: '#f0f0f0' }}
    >
      <svg viewBox="0 0 48 48" width={config.face} height={config.face} className="relative">
        {/* Face Shape */}
        <path d={faceShapes[faceShape]} fill={skinColor} stroke={skinColor} strokeWidth="1" />
        
        {/* Hairstyle */}
        <g>{getHairstyle()}</g>
        
        {/* Eyes */}
        <g>{expression.eyes}</g>
        
        {/* Nose */}
        <circle cx="24" cy="26" r="1.5" fill="#00000030" />
        
        {/* Mouth */}
        <g>{expression.mouth}</g>
        
        {/* Facial Hair */}
        <g>{getFacialHair()}</g>
        
        {/* Accessories */}
        <g>{getAccessories()}</g>
      </svg>
    </Component>
  );
};

export default AvatarDisplay;