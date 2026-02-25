import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Landing() {
  const navigate = useNavigate();

  const handleEnter = (role: string) => {
    // clear old session (optional)
    localStorage.removeItem("user");

    // send role to login page
    navigate("/login", { state: { role } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-violet-600 to-purple-700 flex flex-col justify-center items-center text-white">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-5xl font-bold mb-4">AchieveHub</h1>

        <p className="text-lg mb-10 opacity-90">
          Student Extracurricular Management System
        </p>

        <div className="flex gap-6 justify-center">
          <button
            onClick={() => handleEnter("admin")}
            className="bg-white text-violet-700 px-8 py-3 rounded-xl shadow-lg hover:scale-105 transition duration-300"
          >
            Enter as Admin
          </button>

          <button
            onClick={() => handleEnter("student")}
            className="bg-white text-violet-700 px-8 py-3 rounded-xl shadow-lg hover:scale-105 transition duration-300"
          >
            Enter as Student
          </button>
        </div>
      </motion.div>
    </div>
  );
}