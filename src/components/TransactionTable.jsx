
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'

function TransactionTable({ transactions }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 mt-8">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          Recent Transactions
        </h2>

        <button className="text-blue-600 text-sm font-medium">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-slate-500 border-b">
              <th className="py-4">Type</th>
              <th>Cryptocurrency</th>
              <th>Amount</th>
              <th>Value</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b border-slate-100 hover:bg-slate-50"
              >
                <td className="py-4">
                  <div className={`flex items-center gap-2 font-medium ${
                    transaction.type === 'Buy'
                      ? 'text-green-600'
                      : 'text-red-500'
                  }`}>
                    {transaction.type === 'Buy'
                      ? <ArrowDownLeft size={18} />
                      : <ArrowUpRight size={18} />
                    }
                    {transaction.type}
                  </div>
                </td>

                <td>
                  <p className="font-semibold text-slate-800">
                    {transaction.coin}
                  </p>
                  <p className="text-xs text-slate-500">
                    {transaction.symbol}
                  </p>
                </td>

                <td className="text-slate-700">
                  {transaction.amount}
                </td>

                <td className="font-medium text-slate-800">
                  {transaction.value}
                </td>

                <td className="text-sm text-slate-500">
                  {transaction.date}
                </td>

                <td>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    transaction.status === 'Completed'
                      ? 'bg-green-100 text-green-700'
                      : transaction.status === 'Pending'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TransactionTable
