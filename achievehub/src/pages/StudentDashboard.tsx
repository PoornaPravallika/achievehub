import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface User {
  name: string;
  email: string;
  role: string;
}

interface Achievement {
  title: string;
  category: string;
  date: string;
}

const StudentDashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [form, setForm] = useState<Achievement>({
    title: "",
    category: "",
    date: "",
  });
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedAchievements = localStorage.getItem("achievements");

    // ❌ Not logged in → go to landing
    if (!storedUser) {
      navigate("/");
      return;
    }

    const parsedUser: User = JSON.parse(storedUser);

    // ❌ Wrong role → go to landing
    if (parsedUser.role !== "student") {
      navigate("/");
      return;
    }

    setUser(parsedUser);

    if (storedAchievements) {
      setAchievements(JSON.parse(storedAchievements));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = (e: React.FormEvent) => {
    e.preventDefault();

    let updated = [...achievements];

    if (editIndex !== null) {
      updated[editIndex] = form;
      setEditIndex(null);
    } else {
      updated.push(form);
    }

    setAchievements(updated);
    localStorage.setItem("achievements", JSON.stringify(updated));

    setForm({ title: "", category: "", date: "" });
  };

  const handleEdit = (index: number) => {
    setForm(achievements[index]);
    setEditIndex(index);
  };

  const handleDelete = (index: number) => {
    const updated = achievements.filter((_, i) => i !== index);
    setAchievements(updated);
    localStorage.setItem("achievements", JSON.stringify(updated));
  };

  const progress = Math.min(achievements.length * 20, 100);

  const downloadReport = () => {
    const content = `
Student Report
Name: ${user?.name}
Email: ${user?.email}

Achievements:
${achievements
  .map((a, i) => `${i + 1}. ${a.title} - ${a.category} (${a.date})`)
  .join("\n")}
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "student_report.txt";
    link.click();
  };

  const categoryCount: Record<string, number> = {};
  achievements.forEach((a) => {
    categoryCount[a.category] = (categoryCount[a.category] || 0) + 1;
  });

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 p-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            🎓 Student Dashboard
          </h1>
          {user && (
            <p className="text-gray-600">
              Welcome, <span className="font-semibold">{user.name}</span> 👋
            </p>
          )}
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* Progress */}
      <div className="bg-white mt-6 p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold text-gray-800">📊 Progress</h3>
        <div className="w-full bg-gray-200 rounded-full h-4 mt-3">
          <div
            className="bg-green-500 h-4 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {achievements.length} achievements added
        </p>
      </div>

      {/* Add / Edit Form */}
      <div className="bg-white mt-6 p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold text-gray-800">
          {editIndex !== null ? "✏ Edit Achievement" : "➕ Add Achievement"}
        </h3>

        <form
          onSubmit={handleAddOrUpdate}
          className="grid md:grid-cols-3 gap-4 mt-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Achievement Title"
            value={form.title}
            onChange={handleChange}
            className="border p-2 rounded-lg"
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="border p-2 rounded-lg"
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="border p-2 rounded-lg"
            required
          />

          <button
            type="submit"
            className="md:col-span-3 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg"
          >
            {editIndex !== null ? "Update Achievement" : "Add Achievement"}
          </button>
        </form>
      </div>

      {/* Activities List */}
      <div className="bg-white mt-6 p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold text-gray-800">
          📌 Your Activities
        </h3>

        {achievements.length === 0 ? (
          <p className="text-gray-600 mt-2">No achievements added yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {achievements.map((a, index) => (
              <li
                key={index}
                className="border p-3 rounded-lg flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">
                    {a.title} - {a.category}
                  </p>
                  <p className="text-sm text-gray-500">{a.date}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-400 px-3 py-1 rounded-lg text-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 px-3 py-1 rounded-lg text-white"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Download Report */}
      <div className="mt-6">
        <button
          onClick={downloadReport}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg"
        >
          ⬇ Download Report
        </button>
      </div>
    </div>
  );
};

export default StudentDashboard;