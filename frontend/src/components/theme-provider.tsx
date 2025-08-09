// This file defines the ThemeProvider component, which manages the application's theme (dark, light, or system).
// It uses React Context to provide theme-related state and functions to its children.

import { useEffect, useState } from "react";
import { ThemeProviderContext } from "../lib/contexts";

// Defines the possible theme types.
type Theme = "dark" | "light" | "system";

// Defines the props for the ThemeProvider component.
export type ThemeProviderProps = {
  children: React.ReactNode; // The child components to be rendered within the theme provider.
  defaultTheme?: Theme; // The default theme to use if no theme is found in local storage. Defaults to "system".
  storageKey?: string; // The key used to store the theme preference in local storage. Defaults to "vite-ui-theme".
};

// Defines the shape of the state provided by the ThemeProviderContext.
export type ThemeProviderState = {
  theme: Theme; // The current active theme.
  setTheme: (theme: Theme) => void; // Function to update the current theme.
};

// The main ThemeProvider component.
export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  // Initializes the theme state from local storage or uses the default theme.
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  );

  // useEffect hook to apply the theme to the document's root element.
  useEffect(() => {
    const root = window.document.documentElement;

    // Removes existing theme classes to prevent conflicts.
    root.classList.remove("light", "dark");

    // If the theme is "system", determine the system's preferred color scheme.
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";

      // Adds the system theme class to the root element.
      root.classList.add(systemTheme);
      return;
    }

    // Adds the selected theme class to the root element.
    root.classList.add(theme);
  }, [theme]); // Re-run effect when the theme changes.

  // Defines the value object to be provided by the context.
  const value = {
    theme,
    setTheme: (theme: Theme) => {
      // Stores the selected theme in local storage.
      localStorage.setItem(storageKey, theme);
      // Updates the theme state.
      setTheme(theme);
    },
  };

  return (
    // Provides the theme state and setter function to children components via context.
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}
