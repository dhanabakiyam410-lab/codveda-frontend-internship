
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!username.trim()) {
      setUser(null);
      setError("");
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://api.github.com/users/${username.trim()}`
        );

        if (!response.ok) {
          throw new Error("User not found!");
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setUser(null);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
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
      />

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {user && (
        <div className="profile">
          <img src={user.avatar_url} alt="User avatar" />
          <h2>{user.name || user.login}</h2>
          <p>@{user.login}</p>
          <p>{user.bio || "No bio available"}</p>

          <div className="stats">
            <span>Repositories: {user.public_repos}</span>
            <span>Followers: {user.followers}</span>
            <span>Following: {user.following}</span>
          </div>

          <a href={user.html_url} target="_blank" rel="noreferrer">
            View GitHub Profile
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
