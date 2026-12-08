import { Wallet } from "lucide-react";

function SummaryCard({title , amount , description}){
    return(
        <div className="bg-white rounded-x1 border border-slate-200 shadow-sm">
        {/* Card Header */}
        <div className="text-sm fonr-medium text-slate-500">
            <p className="text-sm font-medium text-shadow-slate-500">
                {title}
            </p>
            <Wallet size={20} className="text-blue-600"/>
        </div>
        {/* Card amount */}
        <h2 className="text-2xl font-bold text-slate-900 mt-4">
            {amount}
        </h2>
        {/* card Description */}
        <p  className="text-sm text-green-600 mt-2">
            {description}
        </p>

        </div>
    )}


export default SummaryCard