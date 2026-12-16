
function StatsCard({ title, value, description }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">

      <h3 className="text-sm font-medium text-slate-500">
        {title}
      </h3>

      <p className="text-3xl font-bold text-slate-800 mt-3">
        {value}
      </p>

      <p className="text-sm text-slate-400 mt-2">
        {description}
      </p>

    </div>
  );
}

export default StatsCard;
