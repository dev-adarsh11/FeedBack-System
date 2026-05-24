import StarRating from "./StarRating";

const FeedbackCard = ({ item }) => {
  return (
    <div
      className={`rounded-xl border bg-slate-900/80 p-4 shadow-lg shadow-black/20 ${
        item.rating < 2 ? "border-red-500/60" : "border-slate-800"
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-slate-100">{item.teacherId?.name || "Unknown Teacher"}</p>
          <p className="text-sm text-slate-400">{item.teacherId?.subject}</p>
        </div>
        <StarRating value={item.rating} readOnly />
      </div>
      <p className="mb-3 text-sm text-slate-200">{item.comment}</p>
      <p className="text-xs text-slate-400">
        {item.isAnonymous ? "Anonymous student" : item.studentId?.name || "Unknown student"} |{" "}
        {new Date(item.createdAt).toLocaleString()}
      </p>
    </div>
  );
};

export default FeedbackCard;
