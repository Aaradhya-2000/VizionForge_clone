// ThemeToggle.js
import React from "react";
import { FaSun, FaMoon } from "react-icons/fa";
import useDarkMode from "./dark";
// import "./ThemeToggle.css"; // link to CSS below

const ThemeToggle = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <label className="theme-switch">
      <input type="checkbox" checked={isDarkMode} onChange={toggleDarkMode} />
      <span className="slider">
        {isDarkMode ? <FaMoon className="icon sun" /> : <FaSun className="icon moon" />}
      </span>
    </label>
  );
};

export default ThemeToggle;
