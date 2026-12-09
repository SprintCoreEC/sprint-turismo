export const lightTheme = {
  colors: {
    background: "#F4F1E8",
    surface: "#FFFFFF",
    text: "#17251E",
    muted: "#68726C",
    primary: "#E84D37",
    primaryDark: "#B93627",
    secondary: "#DCE9D2",
    accent: "#F5C64D",
    ink: "#17251E",
    green: "#35624A",
    map: "#CAD9C1",
    danger: "#C62828",
    border: "#DDDCD3",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 8, md: 12, lg: 20 },
} as const;

export type AppTheme = typeof lightTheme;
