import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

const data = [
  { subject: "Chrome", value: 95 },
  { subject: "Safari", value: 80 },
  { subject: "Firefox", value: 70 },
  { subject: "Edge", value: 85 },
  { subject: "Opera", value: 60 },
];

function RadarStats() {
  return (
    <div className="bg-gradient-to-br from-[#202a57] to-[#171f42] rounded-2xl p-6 shadow-2xl border border-white/5 mt-6">
      <h2 className="text-xl font-bold mb-4">Browser Stats</h2>

      <div className="w-full h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey="subject" stroke="#CBD5E1" />
            <Radar
              dataKey="value"
              stroke="#8B5CF6"
              fill="#8B5CF6"
              fillOpacity={0.5}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RadarStats;