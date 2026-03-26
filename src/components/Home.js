import axios from "axios";
import { useEffect, useState } from "react";

import React from "react";
import { Link } from "react-router-dom";
import ParticleBackground from "./ParticleBackground";

const Home = () => {
  const [liveHeadline, setLiveHeadline] = useState("");
  const [liveDescription, setLiveDescription] = useState("");
  useEffect(() => {
    const fetchLiveTechNews = async () => {
      try {
        const res = await axios.get(
          "https://newsapi.org/v2/top-headlines&apikey=82df1b30cac14ed885dcd2b3b546efe5"
        );

        const article = res.data.articles[0];

        setLiveHeadline(article?.title || "Live Technology News");
        setLiveDescription(
          article?.description || "Latest updates from the world of technology."
        );
      } catch (err) {
        setLiveHeadline("Live Technology News Unavailable");
        setLiveDescription("There was a problem fetching the latest tech updates.");
      }
    };

    fetchLiveTechNews();
  }, []);

  const year = new Date().getFullYear();

  return (
    <div className="home-page">
      {/* Optional particles background */}
      <ParticleBackground />

      {/* HERO SECTION */}
      <section className="hero container">
        <div className="hero-content">
          <p className="hero-pill">READY NEWS</p>
          <h1 className="hero-title">
            Your daily dose of
            <span> ready-to-read news.</span>
          </h1>
          <p className="hero-subtitle">
            Create your own stories, explore curated headlines, and follow live
            updates — all in one place.
          </p>

          <div className="home-action-buttons">
  <Link to="/news" className="home-btn home-btn-primary">
    My News
  </Link>

  <Link to="/live" className="home-btn home-btn-accent">
    Live Updates
  </Link>

  <Link to="/add" className="home-btn home-btn-outline">
    Add News
  </Link>
</div>

        </div>

        <div className="hero-preview">
          <div className="hero-preview-card">
  <p className="hero-preview-category">🔥 Live News (Technology)</p>

  <h3 className="hero-preview-title">{liveHeadline}</h3>

  <p className="hero-preview-text">{liveDescription}</p>

  <Link to="/news" className="btn-read">
    Read News
  </Link>
</div>

        </div>
      </section>

      {/* FEATURE SECTION (to allow scroll) */}
      <section className="home-features container">
        <h2 className="section-title">Why Ready News?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Write & Publish</h3>
            <p>
              Add your own news stories with images, links and categories using
              the powerful editor.
            </p>
          </div>
          <div className="feature-card">
            <h3>Curated Feed</h3>
            <p>
              Browse all saved stories in a clean grid view with quick actions
              to edit or delete.
            </p>
          </div>
          <div className="feature-card">
            <h3>Live Updates</h3>
            <p>
              See live news fetched from APIs and stay updated with what’s
              happening right now.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER WITH COPYRIGHT (visible when you scroll down) */}
      <footer className="footer">
        <p>© {year} Ready News. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
