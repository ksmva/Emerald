import {
  useContext,
  createContext,
  useState,
  useEffect,
} from "react";

const themeAppContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);

    document.documentElement.setAttribute(
      "data-theme",
      theme
    );
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === "dark" ? "light" : "dark"
    );
  };

  return (
    <themeAppContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </themeAppContext.Provider>
  );
}

export const useAppThemeContext = () => {
  return useContext(themeAppContext);
};

export default ThemeProvider;