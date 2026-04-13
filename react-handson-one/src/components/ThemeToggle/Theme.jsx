import React, { useContext, useEffect, useRef, useState } from "react";
import { ThemeProvider } from "../../context/theme";
import "./ContextCard.css";
import Card from "../Card";
function Theme() {
  const containerRef = useRef(null);
  const [themeMode, setthemeMode] = useState("light");
  const lightTheme = () => {
    setthemeMode("light");
  };
  const darkTheme = () => {
    setthemeMode("dark");
  };
  const onChangeBtn = (e) => {
    console.log("changed");
    const darkModeStatus = e.currentTarget.checked;
    darkModeStatus ? darkTheme() : lightTheme();
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.classList.remove("dark", "light");
    el.classList.add(themeMode);
  }, [themeMode]);
  return (
    <div className="mx-auto bg-blue-300 p-8 mt-7 max-w-lg rounded-xl w-full">
      <div className="flex flex-wrap items-center gap-5">
        <div className="hs-tooltip flex items-center gap-x-3">
          <label
            htmlFor="hs-tooltip-example"
            className="hs-tooltip-toggle relative inline-block w-11 h-6 cursor-pointer"
          >
            <input
              type="checkbox"
              id="hs-tooltip-example"
              className="peer sr-only"
              onChange={onChangeBtn}
            />
            <span className="absolute inset-0 bg-gray-300 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-blue-600 peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
            <span className="absolute top-1/2 start-0.5 -translate-y-1/2 size-5 bg-white rounded-full shadow-sm transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
          </label>
          <label htmlFor="hs-tooltip-example" className="text-sm text-gray-700">
            Enable dark mode
          </label>
        </div>
      </div>
      <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
        <Card
          containerRef={containerRef}
          themeMode={themeMode}
          lightTheme={lightTheme}
          darkTheme={darkTheme}
        />
      </ThemeProvider>
    </div>
  );
}

export default Theme;
