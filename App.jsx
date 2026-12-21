
import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

const services = [
  { icon: "✦", title: "Creative Design", desc: "Beautiful digital experiences built with creativity and precision." },
  { icon: "⌘", title: "Web Development", desc: "Powerful, responsive and scalable modern web applications." },
  { icon: "◈", title: "Digital Innovation", desc: "Transforming ambitious ideas into extraordinary solutions." },
];

const projects = [
  { name: "NOVA Experience", type: "Digital Design", number: "01" },
  { name: "Future Commerce", type: "Web Development", number: "02" },
  { name: "Vision Studio", type: "Creative Technology", number: "03" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <motion.header
        className="navbar"
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <a href="#home" className="logo">AURORA<span>.</span></a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Services", "Projects", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>

        <a className="nav-button" href="#contact">Let's Talk ↗</a>
      </motion.header>

      <main>
        <section className="hero" id="home">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.18 } }
            }}
          >
            <motion.div className="eyebrow" variants={fadeUp}>
              <span className="live-dot" /> THE FUTURE IS CREATIVE
            </motion.div>

            <motion.h1 variants={fadeUp}>
              Imagine Beyond.
              <br />
              <span>Create Infinity.</span>
            </motion.h1>

            <motion.p variants={fadeUp}>
              We transform bold ideas into extraordinary digital
              experiences through creativity, technology and innovation.
            </motion.p>

            <motion.div className="hero-actions" variants={fadeUp}>
              <a href="#projects" className="primary-btn">Explore Projects ↗</a>
              <a href="#about" className="secondary-btn">Discover More ↓</a>
            </motion.div>

            <motion.div className="hero-stats" variants={fadeUp}>
              <div><strong>100%</strong><small>Creative Vision</small></div>
              <div><strong>∞</strong><small>Possibilities</small></div>
              <div><strong>24/7</strong><small>Innovation</small></div>
            </motion.div>
          </motion.div>

          <motion.div
            className="visual-area"
            initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.5 }}
          >
            <motion.div className="orbit orbit-one"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }} />

            <motion.div className="orbit orbit-two"
              animate={{ rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }} />

            <motion.div className="orb"
              animate={{ y: [0, -20, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 5, repeat: Infinity }}>
              <div className="orb-inner" />
            </motion.div>

            <motion.div className="floating-card card-top"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity }}>
              ✦ Creative Energy
            </motion.div>

            <motion.div className="floating-card card-bottom"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}>
              ◈ Innovation
            </motion.div>
          </motion.div>

          <div className="scroll-label">SCROLL TO EXPLORE ↓</div>
        </section>

        <motion.section
          className="about section"
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <span className="section-tag">01 — WHO WE ARE</span>
          <h2>Ideas that move<br /><span>the world forward.</span></h2>
          <p>
            We believe great digital experiences begin with imagination.
            By combining innovative thinking, powerful technology and
            exceptional design, we create experiences that inspire.
          </p>
        </motion.section>

        <section className="services section" id="services">
          <div className="section-heading">
            <div>
              <span className="section-tag">02 — WHAT WE DO</span>
              <h2>Our Expertise<span>.</span></h2>
            </div>
            <p>Technology meets creativity.<br />Possibilities become reality.</p>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <motion.div
                className="service-card"
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -12, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <span className="card-arrow">↗</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <span className="section-tag">03 — SELECTED WORK</span>
          <h2>Ideas in <span>Motion.</span></h2>

          <div className="project-list">
            {projects.map((project, index) => (
              <motion.div
                className={`project-item project-${index + 1}`}
                key={project.name}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 12 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span>{project.number}</span>
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type}</p>
                </div>
                <span className="project-arrow">↗</span>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.section
          className="contact section"
          id="contact"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">04 — LET'S CONNECT</span>
          <h2>Ready to create<br /><span>something amazing?</span></h2>
          <a href="mailto:hello@aurora.example" className="primary-btn">
            Start a Conversation ↗
          </a>
        </motion.section>
      </main>

      <footer>
        <a href="#home" className="logo">AURORA<span>.</span></a>
        <p>© 2026 AURORA. Designed with imagination.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
