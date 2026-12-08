
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import SummaryCard from './components/SummaryCard'
import MarketTable from './components/MarketaTable'
import PortfolioChart from './components/PortfolioChart'

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <main className="flex-1">

        <Navbar />
        <MarketTable/>
        <PortfolioChart/>

        <div className="p-8">
          <div className="grid grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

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
