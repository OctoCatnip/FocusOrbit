import { useContext, useEffect, useRef, useState } from "react";
import { OrbitContext } from "../context/OrbitContext";
import * as animeModule from "animejs";

export const PulseTimer: React.FC = () => {
  const anime = (animeModule as any).default || animeModule;
  const context = useContext(OrbitContext);
  if (!context) {
    return null;
  }
  const { state, dispatch } = context;

  const timeRef = useRef<HTMLDivElement>(null);

  // Local state for time inputs
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);

  // Calculate Display Units
  const d = Math.floor(state.timerSeconds / 86400);
  const h = Math.floor((state.timerSeconds % 86400) / 3600);
  const m = Math.floor((state.timerSeconds % 3600) / 60);
  const s = state.timerSeconds % 60;

  // Clock tick interval
  useEffect(() => {
    let interval: number;
    if (state.isTimeRunning) {
      interval = window.setInterval(() => {
        if (state.timerSeconds <= 1) {
          dispatch({ type: "COMPLETE_FOCUS_SESSION" });
          anime({
            targets: timeRef.current,
            scale: [1, 1.25, 0.95, 1],
            rotate: ["0deg", "5deg", "-5deg", "0deg"],
            duration: 600,
            easings: "spring( 1, 80, 10, 10)",
          });
        } else {
          dispatch({ type: "TICK_TIMER" });
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [state.isTimeRunning, state.timerSeconds, dispatch]);

  const handleApplyTime = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: "SET_CUSTOM_TIMER",
      payload: { days, hours, minutes, seconds },
    });
  };
  return (
    <div className="bg-gradient-to-br from-sky-400 to-indigo-500 text-white p-6 md:p-8 rounded-[36px] shadow-clay-light border border-sky-300/40">
      <div
        ref={timeRef}
        className="flex flex-col lg:flex-row items-center justify-between gap-8"
      >
        {/* LEFT / CENTER: Active Countdown Display */}
        <div className="flex-1 text-center" ref={timeRef}>
          <p className="text-xs font-black uppercase tracking-widest text-sky-100 mb-2">
            Focus Countdown
          </p>
          <div className="text-4xl md:text-6xl font-black tracking-tight font-mono mb-6 drop-shadow-md">
            {d > 0 && <span>{String(d).padStart(2, "0")}d : </span>}
            {(d > 0 || h > 0) && <span>{String(h).padStart(2, "0")}h : </span>}
            <span>{String(m).padStart(2, "0")}m : </span>
            <span>{String(s).padStart(2, "0")}s</span>
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={() => dispatch({ type: "TOGGLE_TIMER" })}
              className="px-6 py-3 bg-white text-sky-600 font-extrabold rounded-2xl shadow-clay-btn hover:bg-slate-50 transition-transform active:scale-95"
            >
              {state.isTimeRunning ? "Pause" : "Start Focus"}
            </button>

            <button
              onClick={() => dispatch({ type: "RESET_TIMER" })}
              className="px-5 py-3 bg-sky-600/40 text-white font-bold rounded-2xl border border-sky-200/30 shadow-clay-btn hover:bg-sky-600/60 transition-transform active:scale-95"
            >
              Reset
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Custom Duration Input Panel */}
        <div className="w-full lg:w-80 bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/20 shadow-clay-card">
          <h4 className="text-xs font-black uppercase tracking-wider text-sky-100 mb-4 text-center">
            Set Custom Duration
          </h4>

          <form onSubmit={handleApplyTime} className="space-y-4">
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <label className="text-[10px] uppercase font-bold text-sky-100 block mb-1">
                  Days
                </label>
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={days}
                  onChange={(e) =>
                    setDays(Math.max(0, parseInt(e.target.value) || 0))
                  }
                  className="w-full bg-white/20 text-white font-bold rounded-xl p-2 text-center border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-sky-100 block mb-1">
                  Hours
                </label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={hours}
                  onChange={(e) =>
                    setHours(Math.max(0, parseInt(e.target.value) || 0))
                  }
                  className="w-full bg-white/20 text-white font-bold rounded-xl p-2 text-center border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-sky-100 block mb-1">
                  Mins
                </label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={minutes}
                  onChange={(e) =>
                    setMinutes(Math.max(0, parseInt(e.target.value) || 0))
                  }
                  className="w-full bg-white/20 text-white font-bold rounded-xl p-2 text-center border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-sky-100 block mb-1">
                  Secs
                </label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={seconds}
                  onChange={(e) =>
                    setSeconds(Math.max(0, parseInt(e.target.value) || 0))
                  }
                  className="w-full bg-white/20 text-white font-bold rounded-xl p-2 text-center border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={state.isTimeRunning}
              className="w-full py-2.5 bg-white text-indigo-600 font-black rounded-xl shadow-clay-btn hover:bg-slate-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Set Timer
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
