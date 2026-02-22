import Navbar from "../components/Navbar";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          AI Resume & Job Match Analyzer
        </h1>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Upload your resume, compare it with job descriptions,
          and receive intelligent match scores and improvement suggestions.
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-lg transition">
          Get Started
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6 pb-20">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="font-semibold text-lg mb-2">Match Score</h3>
          <p className="text-gray-600">
            Get an instant percentage score based on job relevance.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="font-semibold text-lg mb-2">Missing Skills</h3>
          <p className="text-gray-600">
            Identify important skills missing from your resume.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="font-semibold text-lg mb-2">AI Suggestions</h3>
          <p className="text-gray-600">
            Receive intelligent recommendations to improve your resume.
          </p>
        </div>
      </div>
    </div>
  );
}