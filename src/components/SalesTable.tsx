const orders = [
  { id: "50001", customer: "TCS", amount: "₹12,000", status: "Open" },
  { id: "50002", customer: "Infosys", amount: "₹20,000", status: "Closed" },
  { id: "50003", customer: "Wipro", amount: "₹18,000", status: "Pending" },
];

function SalesTable() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>

      <table className="w-full">
        <thead>
          <tr className="text-left border-b border-slate-700">
            <th className="pb-3">SO No</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order, index) => (
            <tr key={index} className="border-b border-slate-700">
              <td className="py-4">{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.amount}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SalesTable;