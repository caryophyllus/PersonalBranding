import { useState, useEffect, useRef } from 'react';
import { 
  FaEnvelope, FaMapMarkerAlt, FaClock, 
  FaInstagram, FaGithub, FaDiscord, FaSun, FaMoon,
  FaExternalLinkAlt, FaDownload, FaStar, FaPaperPlane,
  FaTwitter
} from 'react-icons/fa';
import './App.css';
import ParticleBackground from './components/ParticleBackground';

import gwej from './assets/gwej.jpg';
import glowup from './assets/glowup.png';
import cemalcemil from './assets/cemalcemil.png';
import aiupskilling from './assets/aiupskilling.png';
import aiforoceans from './assets/aiforoceans.png';
import musiclab from './assets/musiclab.png';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [animateSkills, setAnimateSkills] = useState(false);

  // State untuk form kontak
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  // Scroll effect navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer untuk animasi skill bars
  useEffect(() => {
    const aboutSection = document.getElementById('about');
    if (!aboutSection) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateSkills(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(aboutSection);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle form
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback(
        '<span style="color:#c65364;"><i class="fas fa-exclamation-circle"></i> Please fill in all fields.</span>'
      );
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setFeedback(
        '<span style="color:#c65364;"><i class="fas fa-envelope"></i> Enter a valid email address.</span>'
      );
      return;
    }
    setFeedback(
      `<span style="color:#2c7a4b;"><i class="fas fa-check-circle"></i> Thanks ${name.split(' ')[0]}! Your message is received. I’ll reply within 24h ✨</span>`
    );
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFeedback(''), 5000);
  };

  // Data skill bars
  const skillBars = [
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 80 },
    { name: 'JavaScript', level: 80 },
    { name: 'React JS', level: 70 },
    { name: 'Git & GitHub', level: 70 },
  ];

  // Portfolio data (Projects)
  const portfolioData = [
    {
      id: 1,
      title: '✨ GlowUp',
      description: 'Personalized skincare and makeup product finder that helps users discover beauty products based on their skin type, budget, and concerns.',
      image: glowup,
      link: 'https://glowup-pink.vercel.app/',
    },
    {
      id: 2,
      title: '🍜 CemalCemil',
      description: 'CemalCemil Semarang is a local food discovery website that helps users explore snack and culinary recommendations around Semarang.',
      image: cemalcemil,
      link: 'https://cemalcemil-six.vercel.app/',
    },
  ];

  // Certificates data
  const certificatesData = [
    {
      id: 1,
      title: '📜 AI Upskilling Program',
      issuer: 'Remote Skills Academy',
      description: 'Completed 14 hours of the AI Upskilling Program.',
      image: [aiupskilling],
      link: 'https://drive.google.com/file/d/1iIwlFqgvH79d3SHZ2_7m8neUsBrLmz-I/view?usp=sharing',
    },
    {
      id: 2,
      title: '📜 AI for Oceans',
      issuer: 'Hour of Code',
      description: 'Completed AI for Oceans and demonstrating and understanding of the basic concepts of Computer Science.',
      image: [aiforoceans],
      link: 'https://drive.google.com/file/d/1EsBXmALOL4nBr2cbOyEeyZdyhYb_p0dL/view?usp=sharing',
    },
    {
      id: 3,
      title: '📜 Music Lab',
      issuer: 'Hour of Code',
      description: 'Completed Music Lab: Jam Session and demonstrating and understanding of the basic concepts of Computer Science.',
      image: [musiclab],
      link: 'https://drive.google.com/file/d/1n_dByIgZlDS2ErGOZgYzzVjVV5-EK6Yl/view?usp=sharing',
    }
  ];

  const cvDownloadLink = 'https://drive.google.com/file/d/1iNw8al5EsPE5kjSVqA_Qfe6b_TEBkdbO/view?usp=sharing';

  return (
    <>
      <ParticleBackground darkMode={darkMode} />

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo">✨</div>
        <div className="nav-links">
          {['Home', 'About', 'Portfolio', 'Contact'].map((item) => (
            <button key={item} onClick={() => scrollToSection(item.toLowerCase())}>
              {item}
            </button>
          ))}
        </div>
        <button onClick={() => setDarkMode(!darkMode)} className="theme-btn">
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </nav>

      <main>
        {/* HERO / HOME */}
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="hero-badge">✨ personal branding</div>
              <h1>
                Malay Imelda<br />
                <span className="hero-highlight">"Meru"</span>
              </h1>
              <div className="hero-tagline">🚀 An Aspiring Web Developer | Interested in Frontend Development</div>
              <p className="hero-desc">
                I am a 11th grade Information Systems, Networks, and Applications student at SMK Negeri 7 Semarang who is enthusiastic about building functional and user-friendly websites.
              </p>
              <div className="hero-buttons">
                <button onClick={() => scrollToSection('contact')} className="btn">
                  Contact Me →
                </button>
                <a href={cvDownloadLink} download className="btn btn-outline">
                  <FaDownload /> Download CV
                </a>
              </div>
            </div>
            <div className="hero-avatar">
              <div className="avatar-icon">
                <img src={gwej} alt="Profile Image" className="profile-img" />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about">
          <div className="container">
            <h2>✨ About Me</h2>
            <div className="about-grid">
              <div className="about-text">
                <h3>📖 Family History</h3>
                <p>I am an only child raised in a supportive and close-knit family. Growing up, I received constant encouragement from my parents to explore my interests and develop my abilities. My father works in the field of technology, specifically in electronics, which has greatly influenced my curiosity and passion for the tech world. Being exposed to his work and knowledge from an early age inspired me to learn more about how technology functions and evolves. With the unwavering support of my family, I continue to pursue my interest in technology while striving to grow both creatively and academically.</p>

                <h3>🎓 Education</h3>
                <ul>
                  <li>SD Hj. Isriati Baiturrahman 1 Semarang (2015-2021)</li>
                  <li>SMP Islam Terpadu PAPB Semarang (2021-2024)</li>
                  <li>SMK Negeri 7 Semarang (2024-now)</li>
                </ul>

                <h3>🏸 Hobbies & Interests</h3>
                <p>I enjoy reading fiction novels and playing games. I'm also exploring my interest in technology, particularly how systems work and how they can be improved.</p>

                <h3>🎯 Career Goals</h3>
                <p>To become a Full-Stack Developer capable of building useful applications while continuously growing in the field of technology. I also aim to deepen my understanding of systems and create solutions that are relevant to user needs.</p>
              </div>

              <div className="skills-box">
                <h3><FaStar /> Soft Skill</h3>
                <div className="skill-tags">
                  <span className="skill-tag">Communication</span>
                  <span className="skill-tag">Team Work</span>
                  <span className="skill-tag">Problem Solving</span>
                  <span className="skill-tag">Time Management</span>
                  <span className="skill-tag">Quick Adaptation</span>
                </div>

                <h3 style={{ marginTop: '2rem' }}>🛠️ Hard Skill</h3>
                <div className="skills-bars">
                  {skillBars.map((skill, idx) => (
                    <div className="skill-bar-item" key={idx}>
                      <div className="skill-name">{skill.name}</div>
                      <div className="skill-bar-bg">
                        <div 
                          className="skill-bar-fill" 
                          style={{ width: `${animateSkills ? skill.level : 0}%` }}
                        >
                          {animateSkills && `${skill.level}%`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PORTFOLIO - Projects & Certificates */}
        <section id="portfolio">
          <div className="container">
            {/* Projects Section */}
            <h2>📁 Projects</h2>
            <div className="portfolio-grid">
              {portfolioData.map((item) => (
                <div className="portfolio-card" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div className="portfolio-card-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="portfolio-link">
                      View Project <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Certificates Section */}
            <div className="certificates-section">
              <h2> 📁 Certificates </h2>
              <div className="certificates-grid">
                {certificatesData.map((cert) => (
                  <div className="certificate-card" key={cert.id}>
                    <img src={cert.image} alt={cert.title} />
                    <div className="certificate-card-content">
                      <h3>{cert.title}</h3>
                      <p className="cert-issuer">{cert.issuer}</p>
                      <p>{cert.description}</p>
                      {cert.link && (
                        <a href={cert.link} target="_blank" rel="noopener noreferrer" className="portfolio-link">
                          View Certificate <FaExternalLinkAlt />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="container">
            <h2>💌 Let's Connect</h2>
            <div className="contact-wrapper">
              <div className="contact-info">
                <FaEnvelope className="contact-icon" />
                <h3>collaborate with me</h3>
                <p>Got a project in mind? Or just want to say hi — I'm always open to new creative conversations.</p>
                <div className="contact-details">
                  <p><FaMapMarkerAlt /> Semarang / remote worldwide</p>
                  <p><FaClock /> replies within 24h</p>
                </div>
                <div className="social-links">
                  <a href="https://www.instagram.com/chiiigirin/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <FaInstagram />
                  </a>
                  <a href="https://github.com/caryophyllus" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <FaGithub />
                  </a>
                  <a href="https://discord.com/users/711412479082627143" target="_blank" rel="noopener noreferrer" aria-label="Discord">
                    <FaDiscord />
                  </a>
                  <a href="https://x.com/chiawwa" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                    <FaTwitter />
                  </a>
                </div>
              </div>
              <div className="contact-form">
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input
                      type="text"
                      id="name"
                      placeholder="Your name *"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      id="email"
                      placeholder="Email address *"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      id="message"
                      placeholder="Tell me about your brand / project *"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn submit-btn">
                    send message <FaPaperPlane />
                  </button>
                  <div
                    className="form-feedback"
                    dangerouslySetInnerHTML={{ __html: feedback }}
                  ></div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <footer>
          <p>© {new Date().getFullYear()} Malay Imelda – Personal Branding</p>
        </footer>
      </main>
    </>
  );
}

export default App;