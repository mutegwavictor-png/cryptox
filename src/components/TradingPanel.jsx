
import { useState } from 'react'
import { ArrowDownUp } from 'lucide-react'

const coins = [
  { name: 'Bitcoin', symbol: 'BTC', price: 97500 },
  { name: 'Ethereum', symbol: 'ETH', price: 3450 },
  { name: 'Solana', symbol: 'SOL', price: 220 },
  { name: 'BNB', symbol: 'BNB', price: 650 },
  { name: 'XRP', symbol: 'XRP', price: 2.4 }
]

function TradingPanel() {

  const [tradeType, setTradeType] = useState('Buy')
  const [selectedCoin, setSelectedCoin] = useState('BTC')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')

  // Find selected cryptocurrency
  const coin = coins.find(
    (item) => item.symbol === selectedCoin
  )

  // Calculate estimated value
  const estimatedValue = Number(amount || 0) * coin.price

  // Handle simulated trade
  function handleTrade(e) {
    e.preventDefault()

    if (!amount || Number(amount) <= 0) {
      setMessage('Please enter a valid amount.')
      return
    }

    setMessage(
      `${tradeType} order simulated successfully: ${amount} ${selectedCoin}`
    )

    setAmount('')
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 mt-8 max-w-xl">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">

        <div className="bg-blue-100 p-3 rounded-lg">
          <ArrowDownUp className="text-blue-600" size={22} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Trade Crypto
          </h2>

          <p className="text-sm text-slate-500">
            Buy and sell cryptocurrencies
          </p>
        </div>

      </div>

      <form onSubmit={handleTrade}>

        {/* Buy / Sell buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">

          <button
            type="button"
            onClick={() => {
              setTradeType('Buy')
              setMessage('')
            }}
            className={`py-3 rounded-lg font-semibold ${
              tradeType === 'Buy'
                ? 'bg-green-600 text-white'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            Buy
          </button>

          <button
            type="button"
            onClick={() => {
              setTradeType('Sell')
              setMessage('')
            }}
            className={`py-3 rounded-lg font-semibold ${
              tradeType === 'Sell'
                ? 'bg-red-500 text-white'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            Sell
          </button>

        </div>

        {/* Cryptocurrency selection */}
        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select Cryptocurrency
          </label>

          <select
            value={selectedCoin}
            onChange={(e) => setSelectedCoin(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-lg bg-white"
          >

            {coins.map((item) => (
              <option key={item.symbol} value={item.symbol}>
                {item.name} ({item.symbol})
              </option>
            ))}

          </select>

        </div>

        {/* Amount input */}
        <div className="mb-5">

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Amount ({selectedCoin})
          </label>

          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value)
              setMessage('')
            }}
            placeholder="Enter amount"
            className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
          />

        </div>

        {/* Estimated value */}
        <div className="bg-slate-50 p-4 rounded-lg mb-5">

          <p className="text-sm text-slate-500">
            Estimated Value
          </p>

          <h3 className="text-2xl font-bold text-slate-900 mt-1">
            ${estimatedValue.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </h3>

          <p className="text-xs text-slate-500 mt-2">
            1 {selectedCoin} = ${coin.price.toLocaleString()}
          </p>

        </div>

        {/* Feedback */}
        {message && (
          <p className="text-sm mb-4 text-blue-600">
            {message}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className={`w-full py-3 rounded-lg text-white font-semibold ${
            tradeType === 'Buy'
              ? 'bg-blue-600 hover:bg-blue-700'
              : 'bg-red-500 hover:bg-red-600'
          }`}
        >
          Simulate {tradeType}
        </button>

      </form>

    </div>
  )
}

export default TradingPanel
