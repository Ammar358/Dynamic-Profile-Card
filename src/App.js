import { useState, useEffect } from "react";
import ProfileCard from "./component/ProfileCard";
import profilesData from "./data/profiles";
import "./style/App.css";

function App() {
  const [profiles, setProfiles] = useState(profilesData);
  const [darkMode, setDarkMode] = useState(true);
  const [search, setSearch] = useState("");

  const toggleFollow = (id) => {
    setProfiles((prevProfiles) =>
      prevProfiles.map((profile) =>
        profile.id === id
          ? { ...profile, isFollowed: !profile.isFollowed }
          : profile
      )
    );
  };

  useEffect(() => {
    console.log("Profiles Updated:", profiles);
  }, [profiles]);

  const filteredProfiles = profiles.filter((profile) =>
    profile.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="top-bar">
        <h1>Team Profiles</h1>

        <div className="controls">
          <input
            type="text"
            placeholder="Search profiles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>
      </header>

      <section className="card-container">
        {filteredProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            {...profile}
            toggleFollow={toggleFollow}
          />
        ))}
      </section>
    </div>
  );
}

export default App;