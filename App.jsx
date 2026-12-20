
import './App.css';

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            NEXORA<span className="text-info">.</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
            <a href="#contact" className="btn btn-info ms-lg-3">Get Started</a>
          </div>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-7">
              <span className="badge bg-info text-dark mb-3">
                INNOVATION FOR TOMORROW
              </span>
              <h1 className="display-3 fw-bold text-white">
                Building Digital
                <span className="text-info"> Future</span>
              </h1>
              <p className="lead text-light mt-4">
                We create innovative technology solutions that help
                businesses grow, transform and succeed in the digital world.
              </p>
              <a href="#services" className="btn btn-info btn-lg mt-3 me-3">
                Explore Services
              </a>
              <a href="#about" className="btn btn-outline-light btn-lg mt-3">
                Learn More
              </a>
            </div>

            <div className="col-lg-5 text-center mt-5 mt-lg-0">
              <i className="bi bi-cpu hero-icon"></i>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <span className="text-info fw-bold">WHO WE ARE</span>
              <h2 className="display-5 fw-bold mt-3">Technology That Moves You Forward</h2>
            </div>
            <div className="col-lg-6">
              <p className="text-secondary fs-5">
                Nexora Technologies focuses on delivering modern,
                reliable and scalable digital solutions for businesses.
                Our goal is to turn ideas into meaningful technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="services-section py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <span className="text-info fw-bold">WHAT WE DO</span>
            <h2 className="display-5 fw-bold text-white mt-2">Our Services</h2>
            <p className="text-light">Smart solutions for modern businesses.</p>
          </div>

          <div className="row g-4">
            {[
              { icon: 'bi-code-slash', title: 'Web Development', desc: 'Modern and responsive websites for your business.' },
              { icon: 'bi-phone', title: 'App Development', desc: 'Powerful mobile experiences for your customers.' },
              { icon: 'bi-cloud', title: 'Cloud Solutions', desc: 'Secure and scalable cloud-based applications.' },
              { icon: 'bi-shield-check', title: 'Cyber Security', desc: 'Protecting digital systems and business data.' },
              { icon: 'bi-bar-chart', title: 'Data Analytics', desc: 'Transforming data into useful insights.' },
              { icon: 'bi-lightbulb', title: 'IT Consulting', desc: 'Technology strategies for business growth.' }
            ].map((service, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="service-card h-100 p-4">
                  <i className={`bi ${service.icon} service-icon`}></i>
                  <h4 className="text-white mt-4">{service.title}</h4>
                  <p className="text-light mb-0">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container py-5 text-center">
          <h2 className="display-5 fw-bold">Ready to Build Something Great?</h2>
          <p className="text-secondary fs-5 mt-3">
            Let's turn your next big idea into reality.
          </p>
          <a href="#contact" className="btn btn-info btn-lg mt-3">
            Contact Us
          </a>
        </div>
      </section>

      <section id="contact" className="contact-section py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-white">Get In Touch</h2>
            <p className="text-light">Let's discuss your next project.</p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-7">
              <form onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you! Your message has been submitted.');
                e.target.reset();
              }}>
                <input className="form-control mb-3" type="text" placeholder="Your Name" required />
                <input className="form-control mb-3" type="email" placeholder="Your Email" required />
                <textarea className="form-control mb-3" rows="5" placeholder="Your Message" required></textarea>
                <button className="btn btn-info btn-lg w-100" type="submit">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark text-white text-center py-4">
        <h4 className="fw-bold">NEXORA<span className="text-info">.</span></h4>
        <p className="text-secondary mb-2">Innovating the Digital Future</p>
        <p className="mb-0">© 2026 Nexora Technologies. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
