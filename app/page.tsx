"use client";

import { useState } from "react";

type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  followers: number;
  public_repos: number;
  location: string | null;
  html_url: string;
};

export default function HomePage() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    const trimmed = username.trim();
    if (!trimmed) {
      setError("Please enter a GitHub username.");
      setUser(null);
      return;
    }

    setLoading(true);
    setError(null);
    setUser(null);

    try {
      const res = await fetch(`https://api.github.com/users/${trimmed}`);

      if (res.status === 404) {
        setError("User not found.");
      } else if (!res.ok) {
        setError("Something went wrong.");
      } else {
        const data: GitHubUser = await res.json();
        setUser(data);
      }
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-center">
          GitHub Profile Fetcher
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username (e.g. octocat)"
            className="flex-1 rounded-lg px-3 py-2 bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-medium"
          >
            Search
          </button>
        </div>

        {loading && <p className="text-sm text-blue-400 mb-2">Fetching...</p>}
        {error && <p className="text-sm text-red-400 mb-2">{error}</p>}

        {user && (
          <div className="mt-4 flex gap-4 items-start">
            <img
              src={user.avatar_url}
              alt={user.login}
              className="w-20 h-20 rounded-full border border-gray-700"
            />
            <div className="space-y-1">
              <a
                href={user.html_url}
                target="_blank"
                className="text-lg font-semibold hover:underline"
              >
                {user.name || user.login}
              </a>
              <p className="text-sm text-gray-300">@{user.login}</p>
              {user.bio && <p className="text-sm text-gray-200">{user.bio}</p>}

              <div className="flex flex-wrap gap-4 text-sm mt-2">
                <span>
                  <span className="font-semibold">{user.followers}</span> followers
                </span>
                <span>
                  <span className="font-semibold">{user.public_repos}</span> repos
                </span>
                {user.location && <span>📍 {user.location}</span>}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}