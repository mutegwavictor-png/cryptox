
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  Wallet,
  ArrowLeftRight,
  Settings,
  Coins
} from 'lucide-react'

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 p-6">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">

        <div className="bg-green-600 p-2 rounded-lg">
          <Coins size={24} className="text-blue-600" />
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          CryptoX
        </h1>

      </div>

      {/* Navigation */}
      <nav className="space-y-2">

        <a
          href="#dashboard"
          className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-600 font-semibold"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </a>

        <a
          href="#markets"
          className="flex items-center gap-3 p-3 rounded-lg text-slate-600 hover:bg-slate-100"
        >
          <ChartNoAxesCombined size={20} />
          Markets
        </a>

        <a
          href="#portfolio"
          className="flex items-center gap-3 p-3 rounded-lg text-slate-600 hover:bg-slate-100"
        >
          <Wallet size={20} />
          Portfolio
        </a>

        <a
          href="#transactions"
          className="flex items-center gap-3 p-3 rounded-lg text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeftRight size={20} />
          Transactions
        </a>

        <a
          href="#settings"
          className="flex items-center gap-3 p-3 rounded-lg text-slate-600 hover:bg-slate-100"
        >
          <Settings size={20} />
          Settings
        </a>

      </nav>

    </aside>
  )
}

export default Sidebar
