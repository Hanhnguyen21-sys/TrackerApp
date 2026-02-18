import React from "react";
import TopNav from "../components/layout/TopNav"; // Adjust the import path as necessary

const Home = () => {
  return (
    <div className="home-container bg-gray-100 min-h-screen">
      <TopNav /> {/* Include the TopNav component here */}
      <div className="main-layout flex">
        <aside className="sidebar w-1/4 bg-white p-4 shadow-md">
          <p className="text-gray-700">Sidebar Content</p>
        </aside>
        <main className="main-content flex-1 p-4">
          <section className="recently-viewed-section mb-6">
            <h2 className="text-xl font-semibold">Recently viewed</h2>
            <div className="card bg-white p-4 shadow-md mt-2">
              <p>School Work</p>
            </div>
          </section>
          <section className="workspace-section">
            <div className="workspace-title mb-4">
              <h2 className="text-xl font-semibold">Workspace Name</h2>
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
            <div className="board-grid grid grid-cols-3 gap-4">
              <div className="board-card bg-white p-4 shadow-md">
                <p>Project 1</p>
              </div>
              <div className="board-card bg-white p-4 shadow-md">
                <p>Project 2</p>
              </div>
              <div className="board-card bg-white p-4 shadow-md">
                <p>Project 3</p>
              </div>
              <div className="create-new-project-tile bg-blue-500 text-white p-4 shadow-md flex items-center justify-center">
                <p>Create New Project</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Home;
