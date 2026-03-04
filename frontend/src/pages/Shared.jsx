// Home.jsx
import React, { useMemo, useEffect, useState } from "react";
import TopNav from "../components/layout/TopNav";
import BoardCard from "../components/layout/BoardCard";
import Sidebar from "../components/layout/Sidebar";

// MUI (for the popup modal that matches your TopNav style)
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
} from "@mui/material";

const seedBoards = [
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

export default function Home() {
  // Boards (use seed data for now; later replace with fetch from backend)
  const [boards, setBoards] = useState(seedBoards);

  // search
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");

  const handleSearch = () => setAppliedQuery(searchQuery.trim());

  const filteredBoards = useMemo(() => {
    const q = appliedQuery.toLowerCase();
    if (!q) return boards;
    return boards.filter(
      (b) =>
        (b.title || "").toLowerCase().includes(q) ||
        (b.teamName || "").toLowerCase().includes(q)
    );
  }, [boards, appliedQuery]);

  return (
    <div className="home-container bg-gray-100 min-h-screen">
      <TopNav
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
      />

      <div className="main-layout flex">
        <Sidebar />

        <main className="main-content flex-1 p-4">
          {/* Recently viewed */}
          <section className="recently-viewed-section mb-6">
            <h2 className="text-xl font-semibold mb-4">Shared Project</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {boards.map((b) => (
                <BoardCard
                  key={b.id}
                  teamName={b.teamName}
                  title={b.title}
                  imageUrl={b.imageUrl}
                  onClick={() => console.log("open board", b.id)}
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
