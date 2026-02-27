// Home.jsx
import React, { useMemo, useEffect, useState } from "react";
import TopNav from "../components/layout/TopNav";
import BoardCard from "../components/layout/BoardCard";
import CreateBoardCard from "../components/layout/CreateBoardCard";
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

  // Modal open/close
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Form state
  const [form, setForm] = useState({
    name: "",
    description: "",
  });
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

  // OPTIONAL: later replace with backend fetch
  // useEffect(() => {
  //   (async () => {
  //     const res = await fetch("/api/projects");
  //     const data = await res.json();
  //     setBoards(data);
  //   })();
  // }, []);

  const openCreateModal = () => setIsCreateOpen(true);

  const closeCreateModal = () => {
    setIsCreateOpen(false);
    setForm({ name: "", description: "" });
  };

  async function handleCreateSubmit() {
    // --- Later: call backend here ---
    // const res = await fetch("/api/projects", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(form),
    // });
    // const created = await res.json();
    // setBoards((prev) => [created, ...prev]);

    // For now: create locally
    const createdLocal = {
      id: Date.now(),
      teamName: "Personal",
      title: form.name,
      imageUrl:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
    };

    setBoards((prev) => [createdLocal, ...prev]);
    closeCreateModal();
  }

  const canSubmit = form.name.trim().length > 0;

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
            <h2 className="text-xl font-semibold mb-4">Recently viewed</h2>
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

          {/* Workspace */}
          <section className="workspace-section">
            <div className="workspace-title mb-4">
              <h2 className="text-xl font-semibold">Your Workspace</h2>
            </div>

            <div className="tabs mb-4">
              <button className="bg-blue-500 text-white px-4 py-2 rounded mr-2">
                Boards
              </button>
              <button className="bg-gray-300 px-4 py-2 rounded mr-2">
                Members
              </button>
              <button className="bg-gray-300 px-4 py-2 rounded">
                Settings
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Create card in the grid too */}
              <CreateBoardCard onClick={openCreateModal} />

              {boards.map((b) => (
                <BoardCard
                  key={`ws-${b.id}`}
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

      {/* Pop up form */}
      <Dialog
        open={isCreateOpen}
        onClose={closeCreateModal}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Create New Project</DialogTitle>

        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField
              label="Project name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              autoFocus
              required
            />
            <TextField
              label="Description"
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
              multiline
              minRows={3}
            />
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={closeCreateModal}>Cancel</Button>
          <Button
            onClick={handleCreateSubmit}
            variant="contained"
            disabled={!canSubmit}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
