import React, { useState } from "react";

export default function Couter() {
  const [counter, setcounter] = useState(0);
  const handleIncrement = () => {
    setcounter((prev) => {
      if (prev == 20) {
        return prev;
      }
      return prev + 1;
    });
  };
  const handleDecrement = () => {
    setcounter((prev) => {
      if (prev == 0) {
        return 0;
      }
      return prev - 1;
    });
  };
  return (
    <div>
      <h1>Counter value : {counter}</h1>
      <div>
        <button type="button" onClick={handleIncrement}>
          Increase Value
        </button>
        <button type="button" onClick={handleDecrement}>
          Decrease Value
        </button>
      </div>
    </div>
  );
}
