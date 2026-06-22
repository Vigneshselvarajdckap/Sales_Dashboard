import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const data = [
    { day: "Mon", value: 100 },
    { day: "Tue", value: 250 },
    { day: "Wed", value: 80 },
    { day: "Thu", value: 300 },
    { day: "Fri", value: 240 },
];

function MainChart() {
    return (
        <div className="bg-gradient-to-br from-[#202a57] to-[#171f42] rounded-2xl p-6 shadow-2xl border border-white/5 h-[420px]">
            <h2 className="text-2xl font-semibold mb-6">Sessions Overview</h2>

            <ResponsiveContainer width="100%" height="80%">
                <LineChart data={data}>
                    <XAxis dataKey="day" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip />
                    <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#7C8CFF"
                        strokeWidth={4}
                        dot={{ r: 5 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

export default MainChart;