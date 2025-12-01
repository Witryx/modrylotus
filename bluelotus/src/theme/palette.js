export const tonePalette = {
  blue: {
    gradient: 'linear-gradient(135deg, #2b5cff, #7ce7ff)',
    surface: 'rgba(43, 92, 255, 0.12)',
    stroke: 'rgba(124, 231, 255, 0.35)',
    text: '#cbe6ff',
    glow: '0 20px 50px rgba(43, 92, 255, 0.25)'
  },
  violet: {
    gradient: 'linear-gradient(135deg, #a855f7, #6366f1)',
    surface: 'rgba(168, 85, 247, 0.12)',
    stroke: 'rgba(99, 102, 241, 0.4)',
    text: '#e8dbff',
    glow: '0 20px 50px rgba(168, 85, 247, 0.25)'
  },
  amber: {
    gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
    surface: 'rgba(245, 158, 11, 0.15)',
    stroke: 'rgba(249, 115, 22, 0.35)',
    text: '#ffe7c2',
    glow: '0 20px 50px rgba(245, 158, 11, 0.22)'
  }
};

export const getTone = (tone) => tonePalette[tone] || tonePalette.blue;
