import React, { useId } from "react";

export default function CurrencyCard({
  amount,
  onAmountchange,
  onCurrencyChange,
  selectCurrency = "usd",
  currencyOptions = [],
  amountDisable = false,
  currencyDisable = false,
  currencytoMode = false,
  currencyfromMode = false,
  convertedAmount,
}) {
  const amountInputId = useId();
  const currencyInputId = useId();
  return (
    <div className="first-div flex justify-between bg-amber-100 p-5 rounded-md">
      <div className="from-div">
        <label htmlFor={amountInputId} className="text-pink-700">
          From
        </label>
        <input
          htmlFor={amountInputId}
          type="number"
          value={amount}
          onChange={(e) => {
            onAmountchange && onAmountchange(Number(e.target.value));
          }}
          className=" bg-blue-50"
          placeholder="Amount"
          disabled={amountDisable}
        />
      </div>
      <div className="currency-div">
        <label htmlFor={currencyInputId} className="text-pink-700">
          Currency Type
        </label>
        <select
          id={currencyInputId}
          name="currency"
          className="bg-amber-200 w-25 rounded-sm p-1"
          onChange={(e) => {
            onCurrencyChange &&
              onCurrencyChange(
                e.target.value,
                currencyfromMode,
                currencytoMode,
              );
          }}
          disabled={currencyDisable}
          value={selectCurrency}
        >
          {currencyOptions?.map((currency) => {
            return (
              <option value={currency} key={currency}>
                {currency}
              </option>
            );
          })}
        </select>
      </div>
    </div>
  );
}
