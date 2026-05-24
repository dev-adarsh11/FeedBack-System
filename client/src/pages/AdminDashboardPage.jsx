import { useEffect, useMemo, useState } from "react";
import FeedbackCard from "../components/FeedbackCard";
import api from "../services/api";

const AdminDashboardPage = () => {
  const [feedback, setFeedback] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [filters, setFilters] = useState({ teacher: "", rating: "" });
  const [feedbackOpen, setFeedbackOpen] = useState(true);

  const loadData = async () => {
    const query = new URLSearchParams();
    if (filters.teacher) query.append("teacher", filters.teacher);
    if (filters.rating) query.append("rating", filters.rating);

    const [feedbackResponse, teachersResponse, dashboardResponse] = await Promise.all([
      api.get(`/feedback?${query.toString()}`),
      api.get("/teachers"),
      api.get("/admin/dashboard"),
    ]);

    setFeedback(feedbackResponse.data.feedback);
    setTeachers(teachersResponse.data.teachers);
    setFeedbackOpen(dashboardResponse.data.settings?.feedbackOpen ?? true);
  };

  useEffect(() => {
    loadData();
  }, [filters.teacher, filters.rating]);

  const lowRatingsCount = useMemo(() => feedback.filter((item) => item.rating < 2).length, [feedback]);

  const toggleFeedback = async () => {
    await api.patch("/admin/settings", { feedbackOpen: !feedbackOpen });
    setFeedbackOpen((prev) => !prev);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl shadow-black/20">
          <p className="text-sm text-slate-400">Total Feedback</p>
          <p className="mt-1 text-2xl font-semibold text-slate-100">{feedback.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl shadow-black/20">
          <p className="text-sm text-slate-400">Low Ratings (&lt; 2)</p>
          <p className="mt-1 text-2xl font-semibold text-red-600">{lowRatingsCount}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl shadow-black/20">
          <p className="text-sm text-slate-400">Feedback Window</p>
          <button
            onClick={toggleFeedback}
            className={`mt-2 rounded-md px-3 py-2 text-sm font-medium text-white ${
              feedbackOpen ? "bg-emerald-600 hover:bg-emerald-500" : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            {feedbackOpen ? "Open (Click to Close)" : "Closed (Click to Open)"}
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl shadow-black/20 md:flex-row">
        <select
          className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-indigo-500 focus:outline-none"
          value={filters.teacher}
          onChange={(event) => setFilters((prev) => ({ ...prev, teacher: event.target.value }))}
        >
          <option value="">All Teachers</option>
          {teachers.map((teacher) => (
            <option key={teacher._id} value={teacher._id}>
              {teacher.name}
            </option>
          ))}
        </select>
        <select
          className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-indigo-500 focus:outline-none"
          value={filters.rating}
          onChange={(event) => setFilters((prev) => ({ ...prev, rating: event.target.value }))}
        >
          <option value="">All Ratings</option>
          {[1, 2, 3, 4, 5].map((rate) => (
            <option key={rate} value={rate}>
              {rate} Star
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {feedback.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-6 text-sm text-slate-400 shadow-xl shadow-black/20">
            No feedback found for selected filters.
          </div>
        ) : (
          feedback.map((item) => <FeedbackCard key={item._id} item={item} />)
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
