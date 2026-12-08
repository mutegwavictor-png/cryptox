
import { TrendingUp, TrendingDown } from 'lucide-react'

const coins = [
  {
    name: 'Bitcoin',
    symbol: 'BTC',
    price: '$97,500.00',
    change: '+2.4%',
    positive: true,
    marketCap: '$1.92T'
  },
  {
    name: 'Ethereum',
    symbol: 'ETH',
    price: '$3,450.00',
    change: '+1.8%',
    positive: true,
    marketCap: '$415B'
  },
  {
    name: 'Solana',
    symbol: 'SOL',
    price: '$220.00',
    change: '-1.2%',
    positive: false,
    marketCap: '$105B'
  },
  {
    name: 'BNB',
    symbol: 'BNB',
    price: '$650.00',
    change: '+0.9%',
    positive: true,
    marketCap: '$94B'
  },
  {
    name: 'XRP',
    symbol: 'XRP',
    price: '$2.40',
    change: '-0.8%',
    positive: false,
    marketCap: '$138B'
  }
]

function MarketTable() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 mt-8 p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          Cryptocurrency Market
        </h2>

        <button className="text-blue-600 text-sm font-medium">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead>
            <tr className="text-sm text-slate-500 border-b">
              <th className="py-4">Asset</th>
              <th>Price</th>
              <th>24h Change</th>
              <th>Market Cap</th>
            </tr>
          </thead>

          <tbody>
            {coins.map((coin) => (
              <tr
                key={coin.symbol}
                className="border-b border-slate-100 hover:bg-slate-50"
              >

                <td className="py-4">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {coin.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {coin.symbol}
                    </p>
                  </div>
                </td>

                <td className="font-medium text-slate-800">
                  {coin.price}
                </td>

                <td>
                  <span className={`flex items-center gap-1 text-sm font-medium ${
                    coin.positive
                      ? 'text-green-600'
                      : 'text-red-500'
                  }`}>
                    {coin.positive
                      ? <TrendingUp size={16} />
                      : <TrendingDown size={16} />
                    }
                    {coin.change}
                  </span>
                </td>

                <td className="text-slate-600">
                  {coin.marketCap}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default MarketTable
