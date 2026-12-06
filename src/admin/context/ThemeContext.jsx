import { createContext, useContext } from "react";

const ThemeContext = createContext({
  theme: "dark",
  isDark: true,
});

export function ThemeProvider({ children }) {
  return (
    <ThemeContext.Provider
      value={{
        theme: "dark",
        isDark: true,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useAdminTheme() {
  return useContext(ThemeContext);
}

export default ThemeProvider;
