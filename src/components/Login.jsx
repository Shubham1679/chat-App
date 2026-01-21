import { useEffect, useRef } from "react";

const Login = ({ username, setUsername, onJoin, error }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleJoin = () => {
    if (!username.trim()) return;
    onJoin();
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-slate-900 to-black">
      <div className="bg-[#2a2a2a] w-96 p-8 rounded-2xl border border-[#333333] shadow-lg">
        {/* App Branding */}
        <div className="text-center mb-6">
          <div
            className="w-14 h-14 mx-auto mb-3 rounded-full 
                          bg-[#3a3a3a] text-[#e5e5e5] 
                          flex items-center justify-center 
                          text-xl font-semibold border border-[#444444]"
          >
            💬
          </div>

          <h1 className="text-2xl font-semibold text-[#e5e5e5]">Chat App</h1>
          <p className="text-sm text-[#a3a3a3] mt-1">
            Connect instantly with rooms
          </p>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleJoin()}
          placeholder="Enter your username"
          className="w-full px-4 py-3 rounded-xl mb-4 text-sm
                     bg-[#1f1f1f] text-[#e5e5e5] placeholder-[#a3a3a3]
                     border border-[#333333]
                     focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />

        {error && (
          <p className="text-sm text-red-400 mt-2 text-center">{error}</p>
        )}

        {/* Button */}
        <button
          onClick={handleJoin}
          disabled={!username.trim()}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl
                     transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Join Chat
        </button>

        {/* Helper text */}
        <p className="text-xs text-center text-[#a3a3a3] mt-4">
          Pick any name. No signup required.
        </p>
      </div>
    </div>
  );
};

export default Login;
