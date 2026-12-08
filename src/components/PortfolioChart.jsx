
import { useState } from 'react'

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts'

const chartData = {
    '24H': [
        { time: '08:00', value: 12000 },
        { time: '10:00', value: 12500 },
        { time: '12:00', value: 12300 },
        { time: '14:00', value: 13200 },
        { time: '16:00', value: 12900 },
        { time: '18:00', value: 13800 },
        { time: '20:00', value: 14500 },
    ],

    '7D': [
        { time: 'Mon', value: 11000 },
        { time: 'Tue', value: 11800 },
        { time: 'Wed', value: 11500 },
        { time: 'Thu', value: 13000 },
        { time: 'Fri', value: 12800 },
        { time: 'Sat', value: 14000 },
        { time: 'Sun', value: 14500 },
    ],

    '1M': [
        { time: 'Week 1', value: 9500 },
        { time: 'Week 2', value: 11000 },
        { time: 'Week 3', value: 12500 },
        { time: 'Week 4', value: 14500 },
    ],

    '1Y': [
        { time: 'Jan', value: 7000 },
        { time: 'Mar', value: 8500 },
        { time: 'May', value: 9000 },
        { time: 'Jul', value: 11000 },
        { time: 'Sep', value: 12500 },
        { time: 'Nov', value: 14500 },
    ]
}

function PortfolioChart() {

    const [period, setPeriod] = useState('7D')

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 mt-8">

            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>
                    <h2 className="text-xl font-bold text-slate-900">
                        Portfolio Performance
                    </h2>

                    <p className="text-2xl font-bold text-slate-900 mt-2">
                        $14,500.00
                    </p>

                    <p className="text-sm text-green-600 mt-1">
                        +8.5% this period
                    </p>
                </div>

                {/* Time filters */}
                <div className="flex gap-2">

                    {['24H', '7D', '1M', '1Y'].map((item) => (

                        <button
                            key={item}
                            onClick={() => setPeriod(item)}
                            className={`px-3 py-2 rounded-lg text-sm font-medium ${period === item
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            {item}
                        </button>

                    ))}

                </div>

            </div>

            {/* Chart */}
            <div className="w-full h-72 mt-8">

                <ResponsiveContainer width="100%" height="100%">

                    <LineChart data={chartData[period]}>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#e2e8f0"
                        />

                        <XAxis
                            dataKey="time"
                            axisLine={false}
                            tickLine={false}
                        />

                        <YAxis
                            domain={['dataMin - 1000', 'dataMax + 1000']}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) => `$${value.toLocaleString()}`}
                            width={85}
                        />

                        <Tooltip
                            formatter={(value) => [
                                `$${value.toLocaleString()}`,
                                'Portfolio Value'
                            ]}
                        />

                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#2563eb"
                            strokeWidth={3}
                            dot={false}
                            activeDot={{ r: 6 }}
                        />

                    </LineChart>

                </ResponsiveContainer>

            </div>

        </div>
    )
}

export default PortfolioChart
