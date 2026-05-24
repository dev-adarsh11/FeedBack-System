import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StarRating from "../components/StarRating";
import api from "../services/api";

const FeedbackFormPage = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    teacherId: "",
    rating: 0,
    comment: "",
    isAnonymous: false,
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTeachers = async () => {
      try {
        const response = await api.get("/teachers");
        setTeachers(response.data.teachers);
      } catch {
        setTeachers([]);
      }
    };

    loadTeachers();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await api.post("/feedback", form);
      setMessage("Feedback submitted successfully.");
      setTimeout(() => navigate("/dashboard"), 800);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to submit feedback.");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl shadow-black/20">
        <h1 className="mb-4 text-2xl font-bold text-slate-100">Submit Feedback</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Select Teacher</label>
            <select
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-indigo-500 focus:outline-none"
              value={form.teacherId}
              onChange={(event) => setForm((prev) => ({ ...prev, teacherId: event.target.value }))}
              required
            >
              <option value="">Choose a teacher</option>
              {teachers.map((teacher) => (
                <option key={teacher._id} value={teacher._id}>
                  {teacher.name} - {teacher.subject}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Rating</label>
            <StarRating value={form.rating} onChange={(rating) => setForm((prev) => ({ ...prev, rating }))} />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Comment</label>
            <textarea
              className="h-28 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              value={form.comment}
              onChange={(event) => setForm((prev) => ({ ...prev, comment: event.target.value }))}
              required
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={form.isAnonymous}
              onChange={(event) => setForm((prev) => ({ ...prev, isAnonymous: event.target.checked }))}
            />
            Submit anonymously
          </label>

          {message && <p className="text-sm text-green-600">{message}</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}

          <button className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-500">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackFormPage;
