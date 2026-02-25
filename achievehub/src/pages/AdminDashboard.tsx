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
  studentEmail?: string;
  status?: "Pending" | "Approved" | "Rejected";
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState<User | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  const [newAchievement, setNewAchievement] = useState<Achievement>({
    title: "",
    category: "",
    date: "",
    studentEmail: "",
    status: "Approved",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedAchievements = localStorage.getItem("achievements");

    if (!storedUser) {
      navigate("/");
      return;
    }

    const parsedUser: User = JSON.parse(storedUser);

    if (parsedUser.role !== "admin") {
      navigate("/");
      return;
    }

    setAdmin(parsedUser);

    if (storedAchievements) {
      const parsedAchievements: Achievement[] = JSON.parse(storedAchievements);

      const withStatus = parsedAchievements.map((a) => ({
        ...a,
        status: a.status || "Pending",
      }));

      setAchievements(withStatus);
      localStorage.setItem("achievements", JSON.stringify(withStatus));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const updateStatus = (index: number, status: "Approved" | "Rejected") => {
    const updated = [...achievements];
    updated[index].status = status;

    setAchievements(updated);
    localStorage.setItem("achievements", JSON.stringify(updated));
  };

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault();

    const updated = [...achievements, newAchievement];
    setAchievements(updated);
    localStorage.setItem("achievements", JSON.stringify(updated));

    setNewAchievement({
      title: "",
      category: "",
      date: "",
      studentEmail: "",
      status: "Approved",
    });
  };

  const totalAchievements = achievements.length;

  const activeStudents = new Set(
    achievements.map((a) => a.studentEmail).filter(Boolean)
  ).size;

  const activeCategories = new Set(
    achievements.map((a) => a.category)
  ).size;

  const approvedCount = achievements.filter((a) => a.status === "Approved").length;
  const rejectedCount = achievements.filter((a) => a.status === "Rejected").length;
  const pendingCount = achievements.filter((a) => a.status === "Pending").length;

  const downloadReport = () => {
    const content = `
Admin System Report
Total Achievements: ${totalAchievements}
Active Students: ${activeStudents}
Active Categories: ${activeCategories}

Achievements List:
${achievements
  .map(
    (a, i) =>
      `${i + 1}. ${a.title} - ${a.category} (${a.date}) - ${a.studentEmail} - ${a.status}`
  )
  .join("\n")}
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "admin_report.txt";
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-600 to-blue-500 p-6">

      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🛠 Admin Dashboard</h1>
          {admin && (
            <p className="text-gray-600">
              Welcome, <span className="font-semibold">{admin.name}</span> 👋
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

      {/* Summary Cards */}
      <div className="grid md:grid-cols-6 gap-4 mt-6">

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-700">📊 Total</h3>
          <p className="text-2xl font-bold text-purple-600">{totalAchievements}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-700">👥 Students</h3>
          <p className="text-2xl font-bold text-blue-600">{activeStudents}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-700">🏷 Categories</h3>
          <p className="text-2xl font-bold text-indigo-600">{activeCategories}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-700">✅ Approved</h3>
          <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-700">❌ Rejected</h3>
          <p className="text-2xl font-bold text-red-600">{rejectedCount}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold text-gray-700">⏳ Pending</h3>
          <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
        </div>
      </div>

      {/* Add Achievement by Admin */}
      <div className="bg-white mt-6 p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold text-gray-800">
          ➕ Add Achievement (Admin)
        </h3>

        <form
          onSubmit={handleAddAchievement}
          className="grid md:grid-cols-4 gap-4 mt-4"
        >
          <input
            type="text"
            placeholder="Title"
            value={newAchievement.title}
            onChange={(e) =>
              setNewAchievement({ ...newAchievement, title: e.target.value })
            }
            className="border p-2 rounded-lg"
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={newAchievement.category}
            onChange={(e) =>
              setNewAchievement({ ...newAchievement, category: e.target.value })
            }
            className="border p-2 rounded-lg"
            required
          />

          <input
            type="date"
            value={newAchievement.date}
            onChange={(e) =>
              setNewAchievement({ ...newAchievement, date: e.target.value })
            }
            className="border p-2 rounded-lg"
            required
          />

          <input
            type="email"
            placeholder="Student Email"
            value={newAchievement.studentEmail}
            onChange={(e) =>
              setNewAchievement({
                ...newAchievement,
                studentEmail: e.target.value,
              })
            }
            className="border p-2 rounded-lg"
            required
          />

          <button
            type="submit"
            className="md:col-span-4 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg"
          >
            Add Achievement
          </button>
        </form>
      </div>

      {/* Achievement List */}
      <div className="bg-white mt-6 p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold text-gray-800">
          📌 Student Achievements
        </h3>

        {achievements.length === 0 ? (
          <p className="text-gray-600 mt-3">No achievements submitted yet.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {achievements.map((a, index) => (
              <li
                key={index}
                className="border p-4 rounded-lg flex flex-col md:flex-row md:justify-between md:items-center gap-3"
              >
                <div>
                  <p className="font-semibold">{a.title}</p>
                  <p className="text-sm text-gray-600">
                    {a.category} • {a.date}
                  </p>
                  <p className="text-sm text-gray-500">
                    {a.studentEmail}
                  </p>
                  <p
                    className={`text-sm font-medium mt-1 ${
                      a.status === "Approved"
                        ? "text-green-600"
                        : a.status === "Rejected"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {a.status}
                  </p>
                </div>

                {a.status === "Pending" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus(index, "Approved")}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => updateStatus(index, "Rejected")}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                    >
                      Reject
                    </button>
                  </div>
                )}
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
          📄 Download System Report
        </button>
      </div>

    </div>
  );
};

export default AdminDashboard;