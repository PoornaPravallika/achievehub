import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ role coming from Landing page
  const role = location.state?.role;

  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");

  const handleSubmit = () => {
    // ❌ if user opens /login directly without role → go back
    if (!role) {
      navigate("/");
      return;
    }

    const userData = {
      name: name || "User",
      role: role,
    };

    // ✅ store user session
    localStorage.setItem("user", JSON.stringify(userData));

    // ✅ redirect to correct dashboard (must match routes.tsx)
    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/student");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-violet-600 to-purple-700 flex justify-center items-center">
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-10 rounded-2xl shadow-2xl w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-violet-700">
          {role === "admin"
            ? isLogin
              ? "Admin Login"
              : "Admin Sign Up"
            : isLogin
            ? "Student Login"
            : "Student Sign Up"}
        </h2>

        {/* Name only for Sign Up */}
        {!isLogin && (
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mb-4 p-3 border rounded-lg"
          />
        )}

        <input
          placeholder="Email"
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-3 border rounded-lg"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-violet-600 text-white py-3 rounded-xl hover:bg-violet-700 transition"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <p
          onClick={() => setIsLogin(!isLogin)}
          className="text-center mt-4 text-sm text-violet-600 cursor-pointer"
        >
          {isLogin
            ? "Don't have an account? Sign up"
            : "Already have an account? Log in"}
        </p>
      </motion.div>
    </div>
  );
}