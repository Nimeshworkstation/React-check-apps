import React, { useState, useContext } from "react";
import HomePage from "./pages/HomePage";
import Couter from "./pages/Couter";
import CurrencyConverter from "./components/CurrencyConverter/CurrencyConverter";
import ColorBar from "./components/ColorBar";
import PasswordGenerator from "./components/PasswordGenerator/PasswordGenerator";
import MyBook from "./components/ContextAPI/MyBook";
import UserContextProvider from "./context/UserContextProvider";
import Theme from "./components/ThemeToggle/Theme";
import Index from "./components/TodoContextLocal/Index";
import TodoIndex from "./components/TodoRedux";
function App() {
  const [color, setcolor] = useState("dark:bg-gray-800");
  const handlecolor = (bgColor) => {
    setcolor(bgColor);
  };
  return (
    <div className={`w-full duration-200 transition-colors ${color}`}>
      <ColorBar handlecolor={handlecolor} />
      <div className="flex">
        <PasswordGenerator />
        <CurrencyConverter />
      </div>
      <div className="flex">
        <UserContextProvider>
          <MyBook />
        </UserContextProvider>
        <Theme />
      </div>
      <div className="flex">
        <Index />
        <TodoIndex />
      </div>
    </div>
  );
}

export default App;
