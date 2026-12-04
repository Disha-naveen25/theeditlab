
"use client";

import { useState } from "react";
import { motion } from "motion/react";

const services = [
  {
    number: "01",
    title: "Event Reels",
    description: "Capturing celebrations, parties and unforgettable moments.",
  },
  {
    number: "02",
    title: "Wedding Reels",
    description: "Beautifully crafted films of love and celebrations.",
  },
  {
    number: "03",
    title: "Car Delivery",
    description: "Making every new car delivery a memorable experience.",
  },
  {
    number: "04",
    title: "Decor Reels",
    description: "Showcasing beautiful setups and creative decorations.",
  },
];

const categories = [
  {
    number: "01",
    title: "Event Reels",
    description: "Every celebration has a story.",
    videos: [
      "event-01.mp4",
      "event-02.mp4",
      "event-03.mp4",
      "event-04.mp4",
      "event-05.mp4",
    ],
  },
  {
    number: "02",
    title: "Wedding Reels",
    description: "Moments made to last forever.",
    videos: ["wedding-01.mp4", "wedding-02.mp4"],
  },
  {
    number: "03",
    title: "Car Delivery",
    description: "The excitement of a brand-new beginning.",
    videos: ["car-delivery-01.mp4"],
  },
  {
    number: "04",
    title: "Decor Reels",
    description: "Details that make every celebration special.",
    videos: ["decor-01.mp4", "decor-02.mp4"],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          THEEDITLAB<span>®</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#about" onClick={closeMenu}>ABOUT</a>
          <a href="#services" onClick={closeMenu}>SERVICES</a>
          <a href="#work" onClick={closeMenu}>OUR WORK</a>
          <a href="#contact" onClick={closeMenu}>CONTACT</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="hero-kicker">
            INDEPENDENT CREATIVE STUDIO · EST. 2025
          </p>

          <h1 className="hero-title">
            WE CREATE
            <br />
            <span>WHAT YOU FEEL.</span>
          </h1>

          <p className="hero-description">
            From celebrations to once-in-a-lifetime moments,
            we turn real experiences into cinematic stories.
          </p>

          <div className="hero-actions">
            <a href="#work" className="hero-button">
              EXPLORE OUR WORK ↗
            </a>
            <a href="#contact" className="explore-link">
              LET'S CREATE TOGETHER
            </a>
          </div>
        </motion.div>

        <div className="hero-bottom">
          <span>EVENTS · WEDDINGS · DELIVERIES</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* SHOWREEL */}
      <motion.section
        className="showreel-section"
        id="showreel"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="showreel-heading">
          <p className="section-label">A GLIMPSE INTO OUR WORLD</p>
          <span>THEEDITLAB® — SHOWREEL</span>
        </div>

        <div className="showreel-frame">
          <video
            className="showreel-video"
            controls
            playsInline
            preload="metadata"
          >
            <source src="/videos/showreel.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>

        <div className="showreel-bottom">
          <p>CAPTURING MOMENTS. CREATING STORIES.</p>
          <p>01 — THE VISUAL EXPERIENCE</p>
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section
        className="intro-section"
        id="about"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">01 — WHO WE ARE</p>

        <h2>
          NOT JUST
          <br />
          <span>VIDEOS.</span>
          <br />
          MEMORIES.
        </h2>

        <div className="intro-bottom">
          <p>
            At THEEDITLAB, we believe every moment deserves
            to be remembered. From grand celebrations to
            personal milestones, we transform experiences
            into cinematic visual stories.
          </p>

          <span className="intro-mark">T.</span>
        </div>
      </motion.section>

      {/* SERVICES */}
      <motion.section
        className="services-section"
        id="services"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="services-heading">
          <p className="section-label">02 — WHAT WE DO</p>

          <h2>
            OUR
            <br />
            <span>SERVICES.</span>
          </h2>

          <p>REAL MOMENTS. CINEMATIC STORIES.</p>
        </div>

        <div className="services-list">
          {services.map((service, index) => (
            <motion.div
              className="service-item"
              key={service.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
            >
              <span className="service-number">{service.number}</span>

              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <span className="service-arrow">↗</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SELECTED WORKS */}
      <motion.section
        className="work-section video-portfolio-section"
        id="work"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="work-header">
          <div>
            <p className="section-label">03 — SELECTED WORKS</p>

            <h2>
              OUR
              <br />
              <span>STORIES.</span>
            </h2>
          </div>

          <p className="work-intro">
            A collection of moments captured,
            edited and brought to life.
          </p>
        </div>

        <div className="video-categories">
          {categories.map((category, index) => (
            <motion.div
              className="video-category"
              key={category.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
              }}
            >
              <div className="video-category-heading">
                <div>
                  <span className="video-category-number">
                    {category.number} / 04
                  </span>

                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>

                <span className="video-category-symbol">↘</span>
              </div>

              <div className="video-card-grid">
                {category.videos.map((video, videoIndex) => (
                  <div className="portfolio-video-card" key={video}>
                    <div className="portfolio-video-frame">
                      <video
                        className="portfolio-video"
                        controls
                        playsInline
                        preload="metadata"
                      >
                        <source
                          src={`/videos/${video}`}
                          type="video/mp4"
                        />
                        Your browser does not support video playback.
                      </video>

                      <span className="video-card-index">
                        {String(videoIndex + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="video-filename">
                      {video
                        .replace(".mp4", "")
                        .replaceAll("-", " ")
                        .toUpperCase()}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="work-note">
          EVERY FRAME HAS A STORY. EVERY STORY DESERVES TO BE SEEN.
        </p>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        className="contact-section"
        id="contact"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">
          04 — HAVE A PROJECT IN MIND?
        </p>

        <h2>
          LET'S MAKE
          <br />
          <span>SOMETHING</span>
          <br />
          UNFORGETTABLE.
        </h2>

        <p className="contact-description">
          Have an event, celebration or special moment
          coming up? Let's create something worth remembering.
        </p>

        <div className="contact-links">
          <a
            href="https://wa.me/918310943520"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            WHATSAPP — 01 ↗
          </a>

          <a
            href="https://wa.me/919113027430"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            WHATSAPP — 02 ↗
          </a>

          <a
            href="https://www.instagram.com/the_edittlab/"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            INSTAGRAM ↗
          </a>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="footer-logo">
          THEEDITLAB®
        </a>

        <p>ART IN EVERY FRAME. STORIES IN EVERY SHOT.</p>

        <span>© 2026 THEEDITLAB. ALL RIGHTS RESERVED.</span>
      </footer>
    </main>
  );
}
