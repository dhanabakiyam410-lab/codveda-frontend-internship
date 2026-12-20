
import { useState, useEffect } from "react";
import "./App.css";

// User cache with size limit
const userCache = new Map();
const CACHE_LIMIT = 50;

function saveToCache(key, data) {
  if (userCache.size >= CACHE_LIMIT) {
    const firstKey = userCache.keys().next().value;
    userCache.delete(firstKey);
  }

  userCache.set(key, data);
}

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const searchName = username.trim();

    if (!searchName) {
      setUser(null);
      setError("");
      setLoading(false);
      return;
    }

    const cachedUser = userCache.get(searchName.toLowerCase());

    if (cachedUser) {
      setUser(cachedUser);
      setError("");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      setUser(null);

      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(searchName)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "User not found!"
              : "Something went wrong. Try again."
          );
        }

        const data = await response.json();

        saveToCache(searchName.toLowerCase(), data);
        setUser(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setUser(null);
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [username]);

  return (
    <div className="app">
      <h1>GitHub User Search</h1>
      <p>Find GitHub users and explore their profiles</p>

      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        aria-label="GitHub username"
      />

      {loading && <p aria-live="polite">Loading...</p>}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {user && (
        <div className="profile">
          <img
            src={user.avatar_url}
            alt={`${user.login} avatar`}
            loading="lazy"
            decoding="async"
            width="120"
            height="120"
          />

          <h2>{user.name || user.login}</h2>
          <p>@{user.login}</p>
          <p>{user.bio || "No bio available"}</p>

          <div className="stats">
            <span>Repositories: {user.public_repos}</span>
            <span>Followers: {user.followers}</span>
            <span>Following: {user.following}</span>
          </div>

          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub Profile
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
