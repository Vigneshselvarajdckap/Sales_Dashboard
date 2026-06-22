function StatsCards() {
  const cards = [
    { value: "2100", title: "TOTAL SESSIONS" },
    { value: "1228", title: "TOTAL VISITORS" },
    { value: "6.92", title: "TIME SPENT" },
    { value: "2.3", title: "AVG REQUESTS" },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`rounded-2xl p-6 shadow-xl ${
            index === 0
              ? "bg-gradient-to-br from-indigo-500 to-purple-600"
              : "bg-[#1B2347]"
          }`}
        >
          <h2 className="text-4xl font-bold">{card.value}</h2>
          <p className="text-gray-300 text-sm mt-3">{card.title}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;