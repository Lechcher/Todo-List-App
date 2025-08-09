// This custom React hook provides a convenient way to access the theme context.
// It ensures that the hook is used within a ThemeProvider, preventing common errors.

import { useContext } from "react";
import { ThemeProviderContext } from "../lib/contexts";

// The `useTheme` hook.
// It consumes the `ThemeProviderContext` to provide access to the current theme and theme setter function.
export const useTheme = () => {
  // Retrieves the context value from ThemeProviderContext.
  const context = useContext(ThemeProviderContext);

  // Throws an error if the hook is used outside of a ThemeProvider.
  // This ensures that the context is always available when `useTheme` is called.
  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  // Returns the theme context, which includes the current theme and the setTheme function.
  return context;
};
