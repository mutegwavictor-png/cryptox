
import { Search, Bell, ChevronDown } from 'lucide-react'

function Navbar() {
  return (
    <header className="w-full bg-white border-b border-slate-200 px-6 py-4">

      <div className="flex items-center justify-between gap-4">

        {/* Search */}
        <div className="relative w-full max-w-md">

          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search cryptocurrencies..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 pl-10 pr-4 outline-none focus:border-blue-500"
          />

        </div>

        {/* Right section */}
        <div className="flex items-center gap-5">

          {/* Notifications */}
          <div className="relative cursor-pointer text-slate-600">
            <Bell size={22} />

            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-3 cursor-pointer">

            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
              VM
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Victor
              </p>

              <p className="text-xs text-slate-500">
                Premium account
              </p>
            </div>

            <ChevronDown size={16} className="text-slate-400" />

          </div>

        </div>

      </div>

    </header>
  )
}

export default Navbar
