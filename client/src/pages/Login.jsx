import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // later this will call backend
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600">
      
      <div className="backdrop-blur-xl bg-white/20 border border-white/30 
                      shadow-2xl rounded-3xl p-10 w-full max-w-md text-white">
        
        <h2 className="text-3xl font-bold text-center mb-8">
          Welcome Back
        </h2>

        <div className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-white/30 
                       placeholder-white/80 focus:outline-none 
                       focus:ring-2 focus:ring-white"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/30 
                       placeholder-white/80 focus:outline-none 
                       focus:ring-2 focus:ring-white"
          />

          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-xl bg-white text-indigo-600 
                       font-semibold hover:bg-gray-200 transition duration-300"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}