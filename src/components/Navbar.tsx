function Navbar() {
  return (
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <button className="bg-indigo-500 px-5 py-3 rounded-xl">
        Download CSV
      </button>
    </div>
  );
}

export default Navbar;