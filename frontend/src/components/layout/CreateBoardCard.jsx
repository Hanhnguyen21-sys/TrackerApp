import React from "react";
import { useNavigate } from "react-router-dom";

export default function CreateBoardCard() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/create-project")}
      className="
            w-full rounded-2xl
            bg-zinc-800/60 border border-white/10
            shadow-lg shadow-black/30
            transition hover:-translate-y-0.5 hover:bg-zinc-800/80
            focus:outline-none focus:ring-2 focus:ring-white/20
            flex flex-col items-center justify-center
            h-full min-h-[168px]
        "
    >
      <div className="text-5xl font-light text-white/60 leading-none">+</div>
      <div className="mt-3 text-base font-medium text-white/60">
        + Create New Project
      </div>
    </button>
  );
}
