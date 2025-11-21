// src/hooks/useDarkMode.js
import { useEffect, useState } from "react";

const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Load from localStorage
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });

  useEffect(() => {
    const className = isDarkMode ? "dark" : "light";
    document.body.classList.remove("dark", "light");
    document.body.classList.add(className);
    localStorage.setItem("theme", className);
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  return { isDarkMode, toggleDarkMode };
};

export default useDarkMode;
