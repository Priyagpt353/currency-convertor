import React, {useId} from 'react';

const InputBox = ({
  label = "",
  amount = "",
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) => {
  
    const amountInputId = useId();
  return (
    <div className={`input-box-container flex flex-col gap-2 ${className}`}>
      <div className="flex justify-between items-center">
        <span className="text-blue-800">{label}</span>
        <span className="text-blue-800">Currency Type</span>
      </div>
      <div className="flex gap-2 items-center">
        <input
          type="number"
          id={amountInputId}
          value={amount}
          onChange={e => onAmountChange && onAmountChange(e.target.value)}
          disabled={amountDisable}
          className={`flex-1 p-2 text-lg rounded-lg border-none outline-none ${amountDisable ? 'bg-gray-100' : 'bg-white'}`}
        />
        <select
          value={selectCurrency}
          onChange={e => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
          className={`p-2 rounded-lg border-none outline-none ${currencyDisable ? 'bg-gray-100' : 'bg-white'}`}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>{currency}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default InputBox;