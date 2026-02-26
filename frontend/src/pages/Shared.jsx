import React, { useState } from "react";
import TopNav from "../components/layout/TopNav";
import BoardCard from "../components/layout/BoardCard";
import Sidebar from "../components/layout/Sidebar";

const sharedBoards = [
  {
    id: 1,
    teamName: "Team Alpha",
    title: "Project 1",
    imageUrl:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
  },
  {
    id: 2,
    teamName: "Team Beta",
    title: "Project 2",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
  },
  {
    id: 3,
    teamName: "Team Gamma",
    title: "Project 3",
    imageUrl:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200",
  },
];

export default function Shared() {
  const [showCreateBoardCard, setShowCreateBoardCard] = useState(false);

  return (
    <div className="bg-gray-100 min-h-screen">
      <TopNav />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4">
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Shared Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sharedBoards.map((b) => (
                <BoardCard
                  key={b.id}
                  teamName={b.teamName}
                  title={b.title}
                  imageUrl={b.imageUrl}
                  onClick={() => console.log("open shared project", b.id)}
                  onStar={() => console.log("star", b.id)}
                />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
