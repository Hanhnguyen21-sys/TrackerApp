import React from "react";

export default function BoardCard({
  teamName,
  title,
  imageUrl,
  onClick,
  onStar,
}) {
  return (
    <button
      onClick={onClick}
      className="
        group relative w-full overflow-hidden rounded-2xl
        bg-zinc-900/60 border border-white/10
        shadow-lg shadow-black/30
        transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/40
        focus:outline-none focus:ring-2 focus:ring-white/20
      "
    >
      {/* top image */}
      <div className="relative h-28">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/60 to-transparent" />

        {/* overlay label on image */}
        <div className="absolute left-3 top-3 rounded-md bg-black/45 px-3 py-1 text-sm font-semibold text-white/90 backdrop-blur">
          {teamName}
        </div>

        {/* star button (optional) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStar?.();
          }}
          className="
            absolute right-3 top-3 rounded-md p-1
            text-white/90 hover:bg-white/10
            opacity-100
          "
          aria-label="Star board"
          title="Star"
        >
          ★
        </button>
      </div>

      {/* bottom title area */}
      <div className="px-4 py-4">
        <p className="text-left text-2xl font-semibold text-white/90">
          {title}
        </p>
      </div>
    </button>
  );
}
