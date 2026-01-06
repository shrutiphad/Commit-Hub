import React, { useState, useEffect } from "react";
import "./dashboard.css";
import Navbar from "../Navbar";

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

   
    const fetchUserRepositories = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/repo/user/${userId}`
        );
        const data = await res.json();
        setRepositories(Array.isArray(data) ? data : []);
        setSearchResults(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching user repos:", err);
      }
    };

    const fetchSuggestedRepositories = async () => {
      try {
        const res = await fetch("http://localhost:3000/repo/all");
        const data = await res.json();
        setSuggestedRepositories(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching suggested repos:", err);
      }
    };

    fetchUserRepositories();
    fetchSuggestedRepositories();
  }, []);

  
  useEffect(() => {
    if (searchQuery === "") {
      setSearchResults(repositories);
    } else {
      const filtered = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filteredRepo);
    }
  }, [searchQuery, repositories]);

  return (
    <>
      <Navbar />

      <section id="dashboard">
        
        <aside>
          <h3>Suggested Repositories</h3>
          {suggestedRepositories.map((repo) => (
            <div key={repo._id}>
              <h4>{repo.name}</h4>
              <p>{repo.description}</p>
            </div>
          ))}
        </aside>

        <main>
          <h2>Your Repositories</h2>

          <div id="search">
            <input
              type="text"
              placeholder="Search repositories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {searchResults.map((repo) => (
            <div key={repo._id}>
              <h4>{repo.name}</h4>
              <p>{repo.description}</p>
            </div>
          ))}
        </main>

        
        <aside>
          <h3>Upcoming Events</h3>
          <ul>
            <li>Tech Conference – Dec 15</li>
            <li>Developer Meetup – Dec 25</li>
            <li>React Summit – Jan 5</li>
          </ul>
        </aside>
      </section>
    </>
  );
};

export default Dashboard;
