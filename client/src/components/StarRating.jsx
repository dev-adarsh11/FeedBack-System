const StarRating = ({ value, onChange, readOnly = false }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => !readOnly && onChange?.(star)}
          className={`text-2xl transition ${star <= value ? "text-amber-400" : "text-slate-600"} ${
            readOnly ? "cursor-default" : "cursor-pointer"
          }`}
          disabled={readOnly}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;
