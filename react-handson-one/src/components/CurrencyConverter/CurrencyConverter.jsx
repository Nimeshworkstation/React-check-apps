import { React, useState } from "react";
import CurrencyCard from "./CurrencyCard";
import "./CurrencyConverter.css";
import useCurrencyInfo from "../../hooks/useCurrencyInfo";
export default function CurrencyConverter() {
  const [currencyTo, setcurrencyTo] = useState("Eur");
  const [currencyFrom, setcurrencyFrom] = useState("Npr");
  const [amount, setAmount] = useState("");
  const [convertedAmount, setconvertedAmount] = useState(0);
  const [currencytoMode, setcurrencytoMode] = useState(true);
  const [currencyfromMode, setcurrencyfromMode] = useState(true);
  const currencyInfo = useCurrencyInfo(currencyFrom);

  const currencyOptions = Object.keys(currencyInfo);
  const handleSwap = () => {
    setcurrencyFrom(currencyTo);
    setcurrencyTo(currencyFrom);
    setAmount(convertedAmount);
    setconvertedAmount(amount);
    setcurrencyfromMode(currencytoMode);
    setcurrencytoMode(currencyfromMode);
  };

  const onAmountChange = (value) => {
    console.log("on amount change");
    setAmount((prev) => (prev = value));
  };
  const onCurrencyChange = (value, currencyfromMode, currencytoMode) => {
    if (currencyfromMode) {
      setcurrencyFrom(value);
    }
    if (currencytoMode) {
      setcurrencyTo(value);
    }
  };

  const handlConvert = () => {
    setconvertedAmount(amount * currencyInfo[currencyTo]);
  };

  return (
    <div className="mx-auto bg-blue-300 p-8 mt-7 max-w-lg rounded-xl flex flex-col">
      <h2 className="text-center text-2xl text-white p-3">
        Currency Converter
      </h2>
      <CurrencyCard
        currencyfromMode={currencyfromMode}
        amount={amount}
        onAmountchange={onAmountChange}
        onCurrencyChange={onCurrencyChange}
        currencyOptions={currencyOptions}
        selectCurrency={currencyFrom}
      />
      <button
        type="button"
        className="bg-amber-700 max-w-25 self-center my-btn text-xl -my-4 z-10"
        onClick={handleSwap}
      >
        Swap
      </button>
      <CurrencyCard
        currencytoMode={currencytoMode}
        amount={convertedAmount}
        convertedAmount={convertedAmount}
        onAmountchange={onAmountChange}
        onCurrencyChange={onCurrencyChange}
        currencyOptions={currencyOptions}
        selectCurrency={currencyTo}
      />
      <button
        type="button"
        className="bg-blue-800 text-2xl text-amber-50 mt-5 rounded-md p-2"
        onClick={handlConvert}
      >
        {`Convert ${currencyFrom} to ${currencyTo}`}
      </button>
    </div>
  );
}
