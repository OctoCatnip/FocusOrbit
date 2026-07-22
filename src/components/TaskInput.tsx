import { useState, useContext } from "react";
import { OrbitContext } from "../context/OrbitContext";
import { motion } from "framer-motion";

export const TaskInput: React.FC = () => {
  const context = useContext(OrbitContext);
  const [title, setTitle] = useState("");

  if (!context) {
    throw new Error("there is no context");
  }
  const handlesubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    context.dispatch({
      type: "ADD_TASK",
      payload: { title },
    });
    setTitle("");
  };
  return (
    <form
      onSubmit={handlesubmit}
      className="flex gap-3 bg-white/60 p-4 rounded-3xl shadow-clay-light boarder-white"
    >
      <input
        type="text"
        placeholder="Enter new task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 px-4 py-3 bg-[#f8fafc] rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-400 font-medium"
      />
      <motion.button
        type="submit"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 12 }}
        className="px-6 py-3 bg-purple-500 text-white font-bold rounded-2xl shadow-clay-btn border border-purple-300/40 hover:bg-purple-600 transition-colors"
      >
        Add
      </motion.button>
    </form>
  );
};

export default TaskInput;
