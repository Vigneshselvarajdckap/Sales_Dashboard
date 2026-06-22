import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import MainChart from "./components/MainChart";
import RightPanel from "./components/RightPanel";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1120] via-[#131c46] to-[#1d275f] text-white p-6">
      <div className="bg-[#141B3A] rounded-3xl overflow-hidden shadow-2xl flex min-h-[90vh]">
        <Sidebar />

        <div className="flex-1 p-8">
          <Navbar />
          <StatsCards />
          <MainChart />
        </div>

        <RightPanel />
      </div>
    </div>
  );
}

export default App;