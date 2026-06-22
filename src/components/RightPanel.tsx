import RadarStats from "./RadarStats";

function RightPanel() {
  return (
    <div className="w-96 bg-[#111735] p-6">
      <h2 className="text-2xl font-bold mb-6">Statistics</h2>

      <div className="space-y-6">
        <div className="bg-[#1B2347] p-5 rounded-2xl">
          <p className="text-gray-400">Online Visitors</p>
          <h3 className="text-3xl font-bold mt-2">312</h3>
        </div>

        <div className="bg-[#1B2347] p-5 rounded-2xl">
          <p className="text-gray-400">New Visitors</p>
          <h3 className="text-3xl font-bold mt-2">136</h3>
        </div>

        <div className="bg-[#1B2347] p-5 rounded-2xl">
          <p className="text-gray-400">Revenue</p>
          <h3 className="text-3xl font-bold mt-2">$3076</h3>
        </div>
      </div>

      <RadarStats />
    </div>
  );
}

export default RightPanel;