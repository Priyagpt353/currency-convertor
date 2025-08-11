import { useState } from 'react'
import InputBox from './component/InputBox';
import useCurrencyInfo from './hooks/useCurrencyInfo';

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("usd");
  const [toCurrency, setToCurrency] = useState("eur");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const fromCurrencyOptions = useCurrencyInfo(fromCurrency);
  const toCurrencyOptions = useCurrencyInfo(toCurrency);

  const handleConvert = () => {
    if (fromCurrencyOptions && toCurrency) {
      const rate = fromCurrencyOptions[toCurrency];
      setConvertedAmount((amount * rate).toFixed(4));
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-400 via-blue-300 to-teal-200">
      <div className="backdrop-blur-lg bg-white/20 rounded-3xl shadow-2xl border border-white/20 p-10 min-w-[350px] max-w-[90vw] flex flex-col items-center">
        <h2 className="text-white tracking-widest font-bold mb-6 text-2xl drop-shadow">
          CURRENCY CONVERTER
        </h2>

        <InputBox
          label="From"
          amount={amount}
          onAmountChange={setAmount}
          onCurrencyChange={setFromCurrency}
          currencyOptions={fromCurrencyOptions ? Object.keys(fromCurrencyOptions) : []}
          selectCurrency={fromCurrency}
          amountDisable={false}
          currencyDisable={false}
          className="mb-4 w-full"
        />

        <button
          onClick={handleSwap}
          className="bg-white/40 border-none rounded-full transform rotate-90 w-10 h-10 flex items-center justify-center text-xl text-blue-700 cursor-pointer shadow mb-4"
          title="Swap currencies"
        >
          &#8646;
        </button>

        <InputBox
          label="To"
          amount={convertedAmount}
          onAmountChange={() => {}}
          onCurrencyChange={setToCurrency}
          currencyOptions={toCurrencyOptions ? Object.keys(toCurrencyOptions) : []}
          selectCurrency={toCurrency}
          amountDisable={true}
          currencyDisable={false}
          className="mb-4 w-full"
        />

        <button
          onClick={handleConvert}
          className="w-full p-3 rounded-xl border-none bg-white/40 text-blue-700 font-bold text-lg cursor-pointer mb-6 shadow"
        >
          Convert {fromCurrency.toUpperCase()} to {toCurrency.toUpperCase()}
        </button>

      </div>
    </div>
  );
}

export default App;