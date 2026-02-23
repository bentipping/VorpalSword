
export const T = {
    // 2.1 Base Colors (Locked)
    bg: "#0F1720",
    surface: "#161F2B",
    surfaceAlt: "#1B2635",
    surfaceInset: "#0C1219",   // Recessed / inset areas
    surfaceHover: "#1E2A3B",   // 7.1 Hover States
    border: "rgba(255,255,255,0.06)",
    borderLight: "rgba(255,255,255,0.06)",

    // 2.2 Text Colors
    text: "#E6EDF3",
    textDim: "#9BA7B4",
    textFaint: "#6B7785",

    // 2.3 Semantic Colors
    accent: "#4C7BD9",
    accentDim: "rgba(76, 123, 217, 0.15)",
    accentGlow: "0 0 8px rgba(76, 123, 217, 0.35)",
    green: "#3FA37C",
    greenDim: "rgba(63, 163, 124, 0.15)",
    amber: "#C78B3C",
    amberDim: "rgba(199, 139, 60, 0.15)",
    red: "#C74646",
    redDim: "rgba(199, 70, 70, 0.15)",
    purple: "#8C6CF0",    // Restricted
    purpleDim: "rgba(140, 108, 240, 0.15)",

    // 3.1 Typography
    mono: '"IBM Plex Mono", "JetBrains Mono", monospace',
    sans: '"Inter", "IBM Plex Sans", "Source Sans 3", sans-serif',
    radius: "4px", // Max 6px
};

export const SCROLLBAR_STYLES = {
    "&::-webkit-scrollbar": { width: "6px", height: "6px" },
    "&::-webkit-scrollbar-track": { background: "transparent" },
    "&::-webkit-scrollbar-thumb": { background: T.border, borderRadius: "3px" },
    "&::-webkit-scrollbar-thumb:hover": { background: T.textDim },
    "&::-webkit-scrollbar-corner": { background: "transparent" },
};

/* Shared tab-button styles for segmented controls (replaces MUI Tabs) */
export const SEGMENTED_CONTROL = {
    display: "inline-flex", gap: "2px", p: "2px",
    bgcolor: T.surfaceInset, borderRadius: T.radius,
    border: `1px solid ${T.border}`,
};

export const SEGMENT_BTN = {
    all: "unset", cursor: "pointer", display: "inline-flex",
    alignItems: "center", gap: "4px",
    px: "10px", py: "4px", borderRadius: "3px",
    fontSize: "11px", fontWeight: 700, fontFamily: T.sans,
    letterSpacing: "0.06em", textTransform: "uppercase",
    color: T.textDim, transition: "all 0.15s ease",
    "&:hover": { color: T.text, bgcolor: T.surfaceHover },
};

export const SEGMENT_BTN_ACTIVE = {
    ...SEGMENT_BTN,
    color: T.text, bgcolor: T.surface,
    boxShadow: `0 1px 3px rgba(0,0,0,0.4)`,
};

