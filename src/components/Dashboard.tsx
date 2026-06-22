import RevenueChart from "./RevenueChart";
import SalesTable from "./SalesTable";
import DeliveryChart from "./DeliveryChart";

function Dashboard() {
    const cards = [
        { title: "Sales Orders", value: "1,248" },
        { title: "Pending Deliveries", value: "92" },
        { title: "Billing Completed", value: "1,010" },
        { title: "Revenue", value: "₹12.8L" },
    ];

    return (
        <div className="p-8">
            {/* KPI Cards */}
            <div className="bg-gradient-to-br from-[#1d2757] to-[#202c66] rounded-2xl p-6 shadow-[0_0_30px_rgba(99,102,241,0.15)] border border-white/5">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl hover:scale-105 hover:bg-white/10 transition-all duration-300"                    >
                        <h3 className="text-gray-500 mb-2">{card.title}</h3>

                        <p className="text-3xl font-bold text-[#0a6ed1]">
                            {card.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <RevenueChart />
                <DeliveryChart />
            </div>

            <SalesTable />
        </div>
    );
}

export default Dashboard;