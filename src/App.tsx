import React, { useState } from 'react';

export default function App() {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState(5);

  const monthlyRate = rate / 100 / 12;
  const n = years * 12;
  const monthly =
    (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n)) || 0;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-96">
        <h1 className="text-xl font-bold mb-4">Loan Calculator</h1>

        <label className="block mb-2">
          Amount:
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full border p-2 rounded"
          />
        </label>

        <label className="block mb-2">
          Interest Rate (%):
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full border p-2 rounded"
          />
        </label>

        <label className="block mb-4">
          Years:
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full border p-2 rounded"
          />
        </label>

        <div className="text-lg font-semibold">
          Monthly Payment: ${monthly.toFixed(2)}
        </div>
      </div>
    </div>
  );
}
