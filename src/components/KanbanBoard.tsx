import React, { useContext } from "react";
import { OrbitContext } from "../context/OrbitContext";
import { motion, AnimatePresence } from "framer-motion";
import { type Task } from "../reducer/orbit"

export const KanbanBoard: React.FC = () => {
  const context = useContext(OrbitContext);
  if (!context) {
    throw new Error("Missing Context Provider");
  }
  const { state, dispatch } = context;

  const columns: Task["column"][] = ["todo", "progress", "done"];

  return (
    <div className="flex flex-col md:flex-row gap-6 justify-center">
      {columns.map((col) => (
        <div
          key={col}
          className="bg-white/40 backdrop-blur-sm w-full md:w-72 p-5 rounded-[32px] shadow-clay-light border border-white/60 flex flex-co"
        >
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 px-2">
            {col}
          </h3>
          <div className="min-h-[250px] space-y-4 flex-1">
            <AnimatePresence>
              {state.tasks
                .filter((t) => t.column === col)
                .map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -2 }}
                    className="bg-white p-4 rounded-2xl shadow-clay-card border border-slate-100/80 flex flex-col gap-3 justify-between"
                  >
                    <p className="font-bold text-slate-700">{task.title}</p>
                    <div className="flex gap-2 justify-end">
                      {col !== "done" && (
                        <button
                          onClick={() =>
                            dispatch({
                              type: "MOVE_TASK",
                              payload: {
                                id: task.id,
                                column: col === "todo" ? "progress" : "done",
                              },
                            })
                          }
                          className="p-2 bg-emerald-100 text-emerald-600 font-bold rounded-xl shadow-clay-card hover:bg-emerald-200 text-xs"
                        >
                          ➔
                        </button>
                      )}
                      <button
                        onClick={() =>
                          dispatch({
                            type: "DELETE_TASK",
                            payload: { id: task.id },
                          })
                        }
                        className="p-2 bg-rose-100 text-rose-600 font-bold rounded-xl shadow-clay-card hover:bg-rose-200 text-xs"
                      >
                        X
                      </button>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </div>
      ))}
    </div>
  );
};

