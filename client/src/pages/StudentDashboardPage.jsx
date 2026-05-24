import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const StudentDashboardPage = () => {
  const { user } = useAuth();
  const [myFeedback, setMyFeedback] = useState([]);

  useEffect(() => {
    const loadMyFeedback = async () => {
      try {
        const response = await api.get("/feedback/my");
        setMyFeedback(response.data.feedback);
      } catch {
        setMyFeedback([]);
      }
    };

    loadMyFeedback();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl shadow-black/20">
        <h1 className="text-2xl font-bold text-slate-100">Welcome, {user?.name}</h1>
        <p className="mt-1 text-sm text-slate-400">{user?.department} Department</p>
        <Link
          to="/feedback"
          className="mt-4 inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          Submit Feedback
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl shadow-black/20">
        <h2 className="mb-4 text-lg font-semibold text-slate-100">My Submitted Feedback</h2>
        {myFeedback.length === 0 ? (
          <p className="text-sm text-slate-400">No feedback submitted yet.</p>
        ) : (
          <div className="space-y-3">
            {myFeedback.map((item) => (
              <div key={item._id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                <p className="font-medium text-slate-100">{item.teacherId?.name}</p>
                <p className="text-sm text-slate-400">
                  Rating: {item.rating} / 5 | {item.isAnonymous ? "Anonymous" : "Named"}
                </p>
                <p className="mt-1 text-sm text-slate-200">{item.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboardPage;
