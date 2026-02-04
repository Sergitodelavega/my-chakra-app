// app/providers.tsx
"use client";

import { ThemeProvider, theme, CSSReset } from "@chakra-ui/core";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>
    <CSSReset />
    {children}
    </ThemeProvider>;
}
