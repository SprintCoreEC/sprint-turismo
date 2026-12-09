export const lightTheme = {
  colors: {
    background: "#F7F8FA",
    surface: "#FFFFFF",
    text: "#171A20",
    muted: "#667085",
    primary: "#2457D6",
    danger: "#C62828",
    border: "#D9DEE8",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 8, md: 12, lg: 20 },
} as const;

export type AppTheme = typeof lightTheme;
