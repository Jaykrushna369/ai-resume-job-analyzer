import { Link } from "react-router-dom";

export default function Upload() {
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
          <Link to="/upload" className="text-blue-600 font-semibold">
            New Analysis
          </Link>
          <Link to="/" className="text-gray-700 hover:text-red-500">
            Logout
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">

        <h1 className="text-3xl font-bold mb-8">
          New Resume Analysis
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Resume Upload Card */}
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">
              Upload Resume
            </h2>

            <div className="border-2 border-dashed border-gray-300 
                            rounded-xl p-10 text-center hover:border-blue-500 transition">

              <p className="text-gray-500 mb-4">
                Drag & drop your resume here
              </p>

              <input
                type="file"
                className="block mx-auto"
              />
            </div>
          </div>

          {/* Job Description Card */}
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">
              Job Description
            </h2>

            <textarea
              placeholder="Paste job description here..."
              className="w-full h-64 p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>

        {/* Analyze Button */}
        <div className="mt-10">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow hover:bg-blue-700 transition">
            Analyze Resume
          </button>
        </div>

      </main>
    </div>
  );
}