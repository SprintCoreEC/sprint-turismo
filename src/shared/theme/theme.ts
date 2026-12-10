export const lightTheme = {
  colors: {
    background: "#F6F6F6",
    surface: "#FFFFFF",
    text: "#111111",
    muted: "#6B6B6B",
    primary: "#111111",
    primaryDark: "#000000",
    secondary: "#F0F0F0",
    accent: "#06C167",
    ink: "#000000",
    green: "#06C167",
    map: "#E8E8E8",
    danger: "#C62828",
    border: "#E2E2E2",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 40 },
  radius: { sm: 6, md: 10, lg: 14 },
} as const;

export type AppTheme = typeof lightTheme;
