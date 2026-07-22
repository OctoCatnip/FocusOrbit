import { useContext } from "react";
import { OrbitContext } from "../context/OrbitContext";

const DailyAcitivityGrid: React.FC = () => {
  const context = useContext(OrbitContext);
  if (!context) return null;
  const { state } = context;

  // Generate last 28 days array
  const daysArray = Array.from({ length: 28 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (27 - idx));
    return d.toISOString().split("T")[0];
  });

  // Green color intensity based on completed sessions count
  const getColorClass = (count: number) => {
    if (!count) return "bg-slate-200/70 border-slate-300/40";
    if (count === 1) return "bg-emerald-300 border-emerald-400";
    if (count === 2) return "bg-emerald-400 border-emerald-500";
    if (count === 3) return "bg-emerald-500 border-emerald-600";
    return "bg-emerald-600 border-emerald-700";
  };

  return (
    <div className="bg-white/60 backdrop-blur-md p-6 rounded-[32px] shadow-clay-light border border-white">
      <div className="lex items-center justify-between mb-4">
        <h3 className="text-sm font-black text-slate-700 uppercase tracking-wider">
          Focus Streak Grid
        </h3>
        <span className="text-xs font-bold text-slate-400">Past 28 Days</span>
      </div>

      {/* GitHub Style Grid */}
      <div className="grid grid-cols-7 gap-2 sm:gap-3">
        {daysArray.map((dateStr) => {
          const count = state.activityLogs[dateStr] || 0;
          return (
            <div
              key={dateStr}
              title="{`${dateStr}: ${count} session(s)'}"
              className={`h-9 rounded-xl shadow-clay-card border flex items-center justify-center text-[10px] font-black transition-all transform hover:scale-110 cursor-pointer ${
                count > 0 ? "text-white" : "text-slate-400"
              } ${getColorClass(count)}`}
            >
              {count > 0 ? count : ""}
            </div>
          );
        })}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4 text-[11px] font-bold text-slate-500">
        <span>Less</span>
        <div className="w-3 h-3 bg-slate-200 rounded-md"></div>
        <div className="w-3 h-3 bg-emerald-300 rounded-md"></div>
        <div className="w-3 h-3 bg-emerald-500 rounded-md"></div>
        <div className="w-3 h-3 bg-emerald-600 rounded-md"></div>
        <span>More</span>
      </div>
    </div>
  );
};

export default DailyAcitivityGrid;
