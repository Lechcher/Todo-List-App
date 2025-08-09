// This file defines the React Context for the ThemeProvider, allowing theme state to be shared across components.

import { createContext } from "react";
import type { ThemeProviderState } from "../components/theme-provider";

// Defines the initial state for the theme context.
// This state is used when the context is first created and provides default values.
const initialState: ThemeProviderState = {
  theme: "system", // Default theme is 'system'.
  setTheme: () => null, // Placeholder function for setTheme, to be overridden by the ThemeProvider component.
};

// Creates the ThemeProviderContext with the defined initial state.
// This context will hold the current theme and a function to update it.
export const ThemeProviderContext =
  createContext<ThemeProviderState>(initialState);
