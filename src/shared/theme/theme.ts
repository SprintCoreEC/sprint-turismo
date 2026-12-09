export const lightTheme = {
  colors: {
    background: "#F5F7F4",
    surface: "#FFFFFF",
    text: "#1C2A21",
    muted: "#59685F",
    primary: "#2D684A",
    primaryDark: "#204B35",
    secondary: "#E5EEE7",
    accent: "#E6B949",
    ink: "#17382A",
    green: "#2D684A",
    map: "#E3ECE5",
    danger: "#C62828",
    border: "#DCE4DE",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 8, md: 12, lg: 16 },
} as const;

export type AppTheme = typeof lightTheme;
