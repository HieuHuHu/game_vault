"use client";

import React, { useState } from 'react';
import Link from 'next/link';

type Game = {
  id: number;
  name: string;
  description: string;
  downloadUrl: string;
};

export default function GameVault() {
  const [games, setGames] = useState<Game[]>([]);
  const [nextId, setNextId] = useState(1);
  const [newGame, setNewGame] = useState({
    name: '',
    description: '',
    downloadUrl: '',
  });

  const addGame = () => {
    if (!newGame.name.trim()) return;
    const game: Game = {
      id: nextId,
      name: newGame.name,
      description: newGame.description,
      downloadUrl: newGame.downloadUrl,
    };
    setGames([...games, game]);
    setNextId(nextId + 1);
    setNewGame({ name: '', description: '', downloadUrl: '' });
  };

  const deleteGame = (id: number) => {
    setGames(games.filter((g) => g.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">My Game Vault</h1>

      {/* Add Game Form */}
      <div className="max-w-xl mx-auto bg-gray-800 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Add a Game</h2>
        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Game Name"
            className="bg-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={newGame.name}
            onChange={(e) => setNewGame({ ...newGame, name: e.target.value })}
          />
          <textarea
            placeholder="Description"
            className="bg-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows={3}
            value={newGame.description}
            onChange={(e) => setNewGame({ ...newGame, description: e.target.value })}
          />
          <input
            type="url"
            placeholder="Download Link"
            className="bg-gray-700 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={newGame.downloadUrl}
            onChange={(e) => setNewGame({ ...newGame, downloadUrl: e.target.value })}
          />
          <button
            onClick={addGame}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded transition"
          >
            Add Game
          </button>
        </div>
      </div>

      {/* Game Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-gray-800 rounded-lg p-4 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold mb-2">{game.name}</h3>
              <p className="text-sm mb-4">{game.description}</p>
            </div>
            <div className="flex justify-between items-center">
              <Link href={game.downloadUrl} target="_blank" rel="noopener noreferrer">
                <span className="text-indigo-400 hover:underline cursor-pointer">Download</span>
              </Link>
              <button
                onClick={() => deleteGame(game.id)}
                className="text-red-400 hover:text-red-300"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {games.length === 0 && (
          <p className="col-span-full text-center text-gray-400">
            No games added yet. Use the form above to add one.
          </p>
        )}
      </div>
    </div>
  );
}