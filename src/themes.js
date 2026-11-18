// day-14-socketlab/src/themes.js
// Bioluminescent Abyss primary theme and alternate realtime stream themes

export const THEMES = {
  bioluminescentAbyss: {
    id: 'bioluminescentAbyss',
    name: 'Bioluminescent Abyss',
    isPrimary: true,
    colors: {
      primary: '#06b6d4',       // Biolum Aqua
      secondary: '#2dd4bf',     // Electric Mint
      accent: '#0891b2',        // Deep Cyan
      bg: '#031726',            // Deep Trench
      card: '#072338',          // Abyssal Surface
      cardHover: '#0d3452',     // Raised Surface
      border: '#0e4369',        // Trench Aqua Border
      text: '#f0fdfa',          // Mint Cream
      textMuted: '#99f6e4',     // Aquamarine Muted
      badge: 'rgba(6, 182, 212, 0.15)',
      glow: 'rgba(6, 182, 212, 0.25)'
    }
  },
  cyberpunkNeon: {
    id: 'cyberpunkNeon',
    name: 'Cyberpunk Neon',
    colors: {
      primary: '#00f2fe',
      secondary: '#ff007f',
      accent: '#39ff14',
      bg: '#060814',
      card: '#0c1024',
      cardHover: '#161c3b',
      border: '#1f2a58',
      text: '#e2f8ff',
      textMuted: '#7dd3fc',
      badge: 'rgba(0, 242, 254, 0.15)',
      glow: 'rgba(0, 242, 254, 0.25)'
    }
  },
  phosphorMatrix: {
    id: 'phosphorMatrix',
    name: 'Phosphor Matrix',
    colors: {
      primary: '#84cc16',
      secondary: '#10b981',
      accent: '#22c55e',
      bg: '#031309',
      card: '#081f12',
      cardHover: '#0d2d1a',
      border: '#166534',
      text: '#f0fdf4',
      textMuted: '#86efac',
      badge: 'rgba(132, 204, 22, 0.15)',
      glow: 'rgba(132, 204, 22, 0.25)'
    }
  },
  tokyoNight: {
    id: 'tokyoNight',
    name: 'Tokyo Night',
    colors: {
      primary: '#8b5cf6',
      secondary: '#38bdf8',
      accent: '#a78bfa',
      bg: '#0a0e1a',
      card: '#121829',
      cardHover: '#1c243d',
      border: '#2a365c',
      text: '#f1f5f9',
      textMuted: '#94a3b8',
      badge: 'rgba(139, 92, 246, 0.15)',
      glow: 'rgba(139, 92, 246, 0.25)'
    }
  }
};

export const DEFAULT_THEME_ID = 'bioluminescentAbyss';
