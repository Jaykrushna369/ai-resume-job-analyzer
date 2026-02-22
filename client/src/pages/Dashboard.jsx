import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-10">
          ResumeAI
        </h2>

        <nav className="flex flex-col space-y-4">
          <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">
            Dashboard
          </Link>

          <Link to="/upload" className="text-gray-700 hover:text-blue-600">
            New Analysis
          </Link>

          <Link to="/" className="text-gray-700 hover:text-red-500">
            Logout
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">

        {/* Top Section */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">
            + New Analysis
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-600">Total Analyses</h3>
            <p className="text-3xl font-bold mt-2">12</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-600">Best Match Score</h3>
            <p className="text-3xl font-bold mt-2 text-green-600">85%</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-600">Average Score</h3>
            <p className="text-3xl font-bold mt-2 text-blue-600">68%</p>
          </div>

        </div>

        {/* Recent Activity Section */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">
            Recent Analyses
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between border-b pb-3">
              <span>Frontend Developer Role</span>
              <span className="text-green-600 font-semibold">82%</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span>Data Analyst Internship</span>
              <span className="text-blue-600 font-semibold">70%</span>
            </div>

            <div className="flex justify-between">
              <span>Backend Engineer Position</span>
              <span className="text-red-500 font-semibold">55%</span>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}