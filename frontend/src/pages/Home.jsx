import React, { useState } from "react"; // Add useState importc
import TopNav from "../components/layout/TopNav"; // Adjust the import path as necessary
import BoardCard from "../components/layout/BoardCard";
import CreateBoardCard from "../components/layout/CreateBoardCard";
import Sidebar from "../components/layout/Sidebar";
const boards = [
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

const Home = () => {
  const [showCreateBoardCard, setShowCreateBoardCard] = useState(false); // Add state for visibility

  return (
    <div className="home-container bg-gray-100 min-h-screen">
      <TopNav /> {/* Include the TopNav component here */}
      <div className="main-layout flex">
        <Sidebar></Sidebar>

        <main className="main-content flex-1 p-4">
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
              {/* <CreateBoardCard /> */}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Home;
