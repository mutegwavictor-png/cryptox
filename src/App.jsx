
import { useState } from 'react'

import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import SummaryCard from './components/SummaryCard'
import MarketTable from './components/MarketaTable'
import PortfolioChart from './components/PortfolioChart'
import TransactionTable from './components/TransactionTable'
import TradingPanel from './components/TradingPanel'

function App() {

  const [transactions, setTransactions] = useState([
    {
      id: 1,
      type: 'Buy',
      coin: 'Bitcoin',
      symbol: 'BTC',
      amount: '0.025 BTC',
      value: '$2,450.00',
      date: 'Dec 08, 2026',
      status: 'Completed'
    },
    {
      id: 2,
      type: 'Sell',
      coin: 'Ethereum',
      symbol: 'ETH',
      amount: '1.5 ETH',
      value: '$5,175.00',
      date: 'Dec 07, 2026',
      status: 'Completed'
    },
    {
      id: 3,
      type: 'Buy',
      coin: 'Solana',
      symbol: 'SOL',
      amount: '10 SOL',
      value: '$2,200.00',
      date: 'Dec 06, 2026',
      status: 'Pending'
    },
    {
      id: 4,
      type: 'Sell',
      coin: 'BNB',
      symbol: 'BNB',
      amount: '2 BNB',
      value: '$1,300.00',
      date: 'Dec 05, 2026',
      status: 'Failed'
    }
  ])

  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <main className="flex-1">

        <Navbar />

        <MarketTable />

        <PortfolioChart />

        <TransactionTable transactions={transactions} />

        <TradingPanel />

        <div className="p-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

            <SummaryCard
              title="Total Balance"
              amount="$24,850.00"
              description="+12.5% this month"
            />

            <SummaryCard
              title="Total Profit"
              amount="$3,240.00"
              description="+8.2% this month"
            />

            <SummaryCard
              title="Total Loss"
              amount="$840.00"
              description="This month"
            />

            <SummaryCard
              title="Available Balance"
              amount="$12,500.00"
              description="Ready to trade"
            />

          </div>

        </div>

      </main>

    </div>
  )
}

export default App
