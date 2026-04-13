import React from "react";
import "./CurrencyConverter.css";

export default function CurrencyButton({ bgcolor, btntext, btnclass }) {
  return (
    <div>
      <button
        type="button"
        className={`${bgcolor} text-2xl text-amber-50 mt-5 rounded-md p-2${btnclass}`}
      >
        {btntext}
      </button>
    </div>
  );
}
