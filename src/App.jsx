import { useState } from 'react'

function App() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("NGN");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

    async function fetchData() {
    try {
      if (!amount) {
        setError("Please enter an amount");
        return;
      }
      setError("");

    const response = await fetch(
      `https://api.exchangeratesapi.io/latest?access_key=1ba34af16afb14ed8ca5e17828a07e7d`
    );

      if (!response.ok) {
        throw new Error("Could not convert.. Try again");
      }

      const data = await response.json();
      console.log(data);

    
      const converted = (amount / data.rates[fromCurrency]) * data.rates[toCurrency];

      setResult(`${amount} ${fromCurrency} = ${converted} ${toCurrency}`);
    } catch (error) {
      console.error(error);
      setError(error.message);
      setResult(null);
    }
  }
  return (
    <>
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Currency Converter
        </h1>

        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Enter Amount</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400"
            type="number"
            placeholder="e.g. 100"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-gray-600 mb-2">From</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="NGN">NGN</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-600 mb-2">To</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="NGN">NGN</option>
            </select>
          </div>
        </div>

        <button
          onClick={fetchData}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Convert
        </button>

        {error && <p className="text-red-600 mt-4 text-center">{error}</p>}

        {result && (
          <div className="mt-6 text-center">
            <p className="text-lg font-semibold text-gray-700">{result}</p>
          </div>
        )}
      </div>
    </div> 
    </>
  )
}

export default App
