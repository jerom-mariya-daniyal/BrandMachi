import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import './App.css';
import CustomCursor from './components/CustomCursor';
import MagneticButton from './components/MagneticButton';
import ProjectDetail from './pages/ProjectDetail';
import projectsData from './data/projects';

/* ────────────────────────────────────────────
   DATA
   ──────────────────────────────────────────── */
const services = [
  {
    num: '01',
    title: 'Brand Identity',
    tag: 'Brand Defining',
    desc: 'We develop cohesive, memorable brand ecosystems that resonate with your core audience and elevate your market presence.',
    tools: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy', 'Market Positioning', 'Naming & Messaging']
  },
  {
    num: '02',
    title: 'Web Design & Development',
    tag: 'Top Performing',
    desc: 'We build lightning-fast, pixel-perfect web experiences that look stunning and perform flawlessly across all devices.',
    tools: ['React', 'Next.js', 'Figma', 'Framer', 'Webflow', 'WordPress', 'Responsive Design', 'SEO Optimization']
  },
  {
    num: '03',
    title: 'UI/UX Systems',
    tag: 'User Focused',
    desc: 'We design intuitive user journeys, wireframes, and prototypes that make digital products a joy to use.',
    tools: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design Systems', 'Information Architecture']
  },
  {
    num: '04',
    title: 'Digital Marketing',
    tag: 'Data Driven',
    desc: 'Data-driven campaigns to accelerate your growth, maximize conversions, and create lasting engagement with your audience.',
    tools: ['Google Ads', 'Meta Ads', 'SEO & SEM', 'Email Marketing', 'Analytics & Reporting', 'Content Strategy']
  },
  {
    num: '05',
    title: 'Social Media Marketing',
    tag: 'Audience Growing',
    desc: 'Strategic social presence that builds communities, drives engagement, and turns followers into loyal customers.',
    tools: ['Content Planning', 'Campaign Management', 'Community Management', 'Paid Social', 'Analytics', 'Influencer Outreach']
  },
  {
    num: '06',
    title: 'Motion & Video',
    tag: 'Motion with Purpose',
    desc: 'Captivating motion graphics and video content that tells your brand story and keeps your audience engaged.',
    tools: ['After Effects', 'Premiere Pro', 'Motion Graphics', 'Promotional Videos', 'Explainers', 'Color Grading']
  }
];

const stats = [
  '50+ Happy Clients',
  '120+ Successful Projects',
  '5+ Years of Experience',
  '100% Customer Satisfaction',
  '30+ Leading Platforms',
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, TechVentures',
    text: 'BrandMachii transformed our online presence completely. Their attention to detail and creative vision exceeded every expectation we had.'
  },
  {
    name: 'James Carter',
    role: 'Founder, NovaBrand',
    text: 'Working with BrandMachii was a game-changer. They delivered a brand identity that perfectly captures who we are as a company.'
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Director, Elevate Co',
    text: 'Their digital marketing strategy doubled our engagement in three months. Professional, creative, and results-driven team.'
  },
  {
    name: 'David Chen',
    role: 'CTO, AppForge',
    text: 'The web design and development work was outstanding. Fast, responsive, and beautifully crafted from start to finish.'
  }
];

const faqs = [
  {
    q: 'What services does BrandMachii offer?',
    a: 'We offer brand identity, web design & development, UI/UX systems, digital marketing, social media marketing, and motion & video production — everything you need to build and grow your brand.'
  },
  {
    q: 'How does a project typically work?',
    a: 'We start with a discovery call to understand your goals. Then we create a proposal with scope, timeline, and budget. Once approved, we move into design, development, and delivery with regular check-ins.'
  },
  {
    q: 'How long does a typical project take?',
    a: 'It depends on the scope. A brand identity project typically takes 3-4 weeks, while a full website build can take 6-10 weeks. We always set clear timelines upfront.'
  },
  {
    q: 'Do you work with startups or only established brands?',
    a: 'Both! We love working with ambitious startups as well as established companies looking to refresh or scale their brand presence.'
  },
  {
    q: 'What makes BrandMachii different?',
    a: 'We combine strategic thinking with premium design execution. Every project is treated as a partnership — we care about your success as much as you do, and our results speak for themselves.'
  },
  {
    q: 'How do you handle feedback and revisions?',
    a: 'We welcome feedback at every stage. Our process includes structured revision rounds to ensure the final product perfectly aligns with your vision while maintaining creative and technical excellence.'
  }
];

const experienceRoles = [
  'Brand Strategist',
  'UI/UX Designer',
  'Creative Director',
  'Web Developer',
  'Marketing Lead',
  'Visual Designer',
  'Growth Hacker',
  'Content Creator',
];

const teamMembers = [
  {
    name: 'Alex Rivera',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
    skills: ['Brand Strategy', 'Art Direction', 'Visual Identity', 'Team Leadership']
  },
  {
    name: 'Maya Chen',
    role: 'Lead Designer',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=600&auto=format&fit=crop',
    skills: ['UI/UX Design', 'Figma', 'Prototyping', 'Design Systems']
  },
  {
    name: 'Jordan Blake',
    role: 'Full-Stack Developer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
    skills: ['React', 'Next.js', 'Node.js', 'TypeScript']
  },
  {
    name: 'Sofia Patel',
    role: 'Marketing Strategist',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=600&auto=format&fit=crop',
    skills: ['SEO & SEM', 'Google Ads', 'Data Analytics', 'Content Strategy']
  },
  {
    name: 'Marcus Lee',
    role: 'Motion Designer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop',
    skills: ['After Effects', 'Cinema 4D', 'Motion Graphics', 'Video Editing']
  },
  {
    name: 'Emma Torres',
    role: 'Brand Consultant',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
    skills: ['Market Research', 'Brand Positioning', 'Client Relations', 'Workshop Facilitation']
  }
];

/* ────────────────────────────────────────────
   HOME PAGE
   ──────────────────────────────────────────── */
function HomePage() {
  const [openSkill, setOpenSkill] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', details: '' });
  const [focused, setFocused] = useState('');
  const projects = projectsData;

  const handleSubmit = async (e) => {
    e.preventDefault();
    // In production, replace with your backend endpoint or Formspree/EmailJS
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
    try {
      const res = await fetch(`${API_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, message: formData.details })
      });
      if (res.ok) setFormData({ name: '', email: '', details: '' });
    } catch (err) {
      // Graceful fallback: open mailto link
      window.location.href = `mailto:hello@brandmachii.com?subject=New Project from ${formData.name}&body=${encodeURIComponent(formData.details)}`;
      setFormData({ name: '', email: '', details: '' });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  /* Card-drawing animation variants */
  const cardDeal = {
    hidden: (i) => ({
      opacity: 0,
      y: 80,
      x: 0,
      rotate: (i - 2.5) * 8,
      scale: 0.85,
    }),
    visible: (i) => ({
      opacity: 1,
      y: 0,
      x: 0,
      rotate: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        delay: i * 0.12,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <>
      {/* ===== 1. NAVBAR ===== */}
      <nav className="nav">
        <Link to="/" className="nav-logo">BrandMachii ©</Link>
        <div className="nav-links-desktop">
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#team">Team</a>
          <a href="#testimonials">Reviews</a>
          <a href="#contact" className="nav-contact-btn">Contact</a>
        </div>
        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mobile-menu-links">
              {['Skills', 'About', 'Portfolio', 'Team', 'Reviews', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== 2. HERO ===== */}
      <section className="hero">
        <motion.div
          className="hero-inner"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div className="hero-subtitle-top" variants={fadeUp}>
            <span>Creative Agency</span>
          </motion.div>
          <motion.h1 className="hero-title" variants={fadeUp}>
            <span className="hero-line">BRAND</span>
            <span className="hero-line hero-line-outline">MACHII</span>
          </motion.h1>
          <motion.div className="hero-subtitle-bottom" variants={fadeUp}>
            <span>Elevating Brands Worldwide</span>
          </motion.div>
          <motion.p className="hero-desc" variants={fadeUp}>
            Creative Agency & Design Studio, based globally.
          </motion.p>
        </motion.div>
        <div className="hero-scroll-hint">
          <span>/ Services, Skills, Abilities</span>
        </div>
      </section>

      {/* ===== 3. SKILLS / SERVICES ===== */}
      <section id="skills" className="section skills-section">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          / Services, Skills, Abilities
        </motion.div>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What we do best?
        </motion.h2>
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          We lead brands, teams, and projects — creating design, web, video, and marketing solutions that help businesses grow and make a real impact.
        </motion.p>

        <div className="skills-accordion">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              className={`skill-card ${openSkill === i ? 'skill-card--open' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <button
                className="skill-card-header"
                onClick={() => setOpenSkill(openSkill === i ? null : i)}
              >
                <div className="skill-card-left">
                  <span className="skill-num">{s.num}.</span>
                  <span className="skill-title">{s.title}</span>
                </div>
                <div className="skill-card-right">
                  <span className="skill-tag">{s.tag}</span>
                  <ChevronDown
                    size={20}
                    className={`skill-chevron ${openSkill === i ? 'skill-chevron--open' : ''}`}
                  />
                </div>
              </button>
              <AnimatePresence>
                {openSkill === i && (
                  <motion.div
                    className="skill-card-body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="skill-desc">{s.desc}</p>
                    <div className="skill-tools">
                      {s.tools.map((tool) => (
                        <span key={tool} className="skill-tool-tag">{tool}</span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== 4. ABOUT ===== */}
      <section id="about" className="section about-section">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          / About Us
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Creative at the core
        </motion.h2>
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="about-text">
            <strong>Designers. Marketers. Builders. Problem-solvers.</strong><br />
            We bridge creativity with strategy, solving problems across every touchpoint. Our work strengthens brands, drives revenue growth, and creates digital experiences that people remember.
          </p>
          <p className="about-text">
            Our impact is measurable, our standards are high, and our commitment to your success is unwavering.
          </p>
          <div className="about-ctas">
            <a href="#contact" className="about-cta-btn about-cta-primary">
              <Mail size={16} /> Get in Touch
            </a>
            <a href="mailto:hello@brandmachii.com" className="about-cta-btn">
              <Mail size={16} /> Copy Email
            </a>
          </div>
        </motion.div>
      </section>

      {/* ===== 5. STATS MARQUEE ===== */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[...stats, ...stats, ...stats, ...stats].map((s, i) => (
            <span key={i} className="marquee-item">
              {s} <span className="marquee-sep">✱</span>
            </span>
          ))}
        </div>
      </div>

      {/* ===== 6. PORTFOLIO ===== */}
      <section id="portfolio" className="section portfolio-section">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          / Portfolio Projects
        </motion.div>
        <div className="portfolio-header-row">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Selected Work
          </motion.h2>
          <motion.p
            className="portfolio-sub"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            A carefully picked showcase of projects that highlight our commitment to design excellence.
          </motion.p>
        </div>

        <motion.div
          className="portfolio-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          {projects.map((p) => (
            <motion.div key={p._id} className="portfolio-card" variants={fadeUp}>
              <Link to={`/project/${p._id}`} className="portfolio-card-link">
                <div className="portfolio-img-wrap">
                  <img src={p.imageUrl} alt={p.title} loading="lazy" />
                  <div className="portfolio-card-overlay">
                    <ArrowUpRight size={28} />
                  </div>
                </div>
                <div className="portfolio-card-info">
                  <h3>{p.title}</h3>
                  <span className="portfolio-cat">{p.category}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ===== 7. EXPERIENCE TICKER ===== */}
      <div className="experience-ticker">
        <div className="ticker-track">
          {[...experienceRoles, ...experienceRoles, ...experienceRoles, ...experienceRoles].map((role, i) => (
            <span key={i} className="ticker-item">{role}</span>
          ))}
        </div>
      </div>

      {/* ===== 8. TEAM ===== */}
      <section id="team" className="section team-section">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          / Our Team
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Meet the Team
        </motion.h2>
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          The talented people behind every pixel, campaign, and brand transformation.
        </motion.p>

        <div className="team-grid">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              className="team-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={cardDeal}
            >
              <div className="team-card-inner">
                {/* Front Face */}
                <div className="team-card-front">
                  <div className="team-card-img-wrap">
                    <img src={member.image} alt={member.name} loading="lazy" />
                  </div>
                  <div className="team-card-info">
                    <h3 className="team-card-name">{member.name}</h3>
                    <span className="team-card-role">{member.role}</span>
                  </div>
                </div>

                {/* Skills Drawer (slides down on hover) */}
                <div className="team-card-drawer">
                  <div className="team-card-drawer-content">
                    <span className="team-card-drawer-label">Expertise</span>
                    <div className="team-card-skills">
                      {member.skills.map((skill) => (
                        <span key={skill} className="team-skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== 9. TESTIMONIALS ===== */}
      <section id="testimonials" className="section testimonials-section">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          / Testimonials
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What people say
        </motion.h2>

        <motion.div
          className="testimonials-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} className="testimonial-card" variants={fadeUp}>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.name.charAt(0)}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ===== 10. FAQ ===== */}
      <section className="section faq-section">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          / FAQ
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <button
                className="faq-question"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`faq-chevron ${openFaq === i ? 'faq-chevron--open' : ''}`}
                />
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== 11. CONTACT ===== */}
      <section id="contact" className="section contact-section">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          / Contact Information
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          How can we help?
        </motion.h2>
        <motion.p
          className="section-subtitle contact-sub"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          We would love to hear more about your project or company. Share the goal, budget range, and when you want to start. We'll reply with the next step.
        </motion.p>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="input-group">
            <label className={focused === 'name' || formData.name ? 'active' : ''}>What's your name?</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onFocus={() => setFocused('name')}
              onBlur={() => setFocused('')}
              required
            />
            <motion.div
              className="underline"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: focused === 'name' ? 1 : 0 }}
              transition={{ duration: 0.4, ease: 'circOut' }}
            />
          </div>

          <div className="input-group">
            <label className={focused === 'email' || formData.email ? 'active' : ''}>What's your email?</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused('')}
              required
            />
            <motion.div
              className="underline"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: focused === 'email' ? 1 : 0 }}
              transition={{ duration: 0.4, ease: 'circOut' }}
            />
          </div>

          <div className="input-group">
            <label className={focused === 'details' || formData.details ? 'active' : ''}>Tell us about your project</label>
            <textarea
              name="details"
              rows="1"
              value={formData.details}
              onChange={(e) => {
                handleChange(e);
                e.target.style.height = 'auto';
                e.target.style.height = e.target.scrollHeight + 'px';
              }}
              onFocus={() => setFocused('details')}
              onBlur={() => setFocused('')}
              required
            />
            <motion.div
              className="underline"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: focused === 'details' ? 1 : 0 }}
              transition={{ duration: 0.4, ease: 'circOut' }}
            />
          </div>

          <MagneticButton className="submit-btn">
            Send it!
          </MagneticButton>
        </motion.form>
      </section>

      {/* ===== 12. MARQUEE CTA ===== */}
      <div className="cta-marquee">
        <div className="cta-marquee-track">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="cta-marquee-item">
              Let's work together <span className="cta-star">✱</span>
            </span>
          ))}
        </div>
      </div>

      {/* ===== 13. FOOTER ===== */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <h3 className="footer-logo">BrandMachii</h3>
            <p>Premium creative agency crafting digital experiences that inspire and convert.</p>
            <p className="footer-location"><MapPin size={14} /> Based Globally</p>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Main Menu</h4>
            <ul>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#team">Team</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <ul>
              <li><a href="mailto:hello@brandmachii.com"><Mail size={14} /> hello@brandmachii.com</a></li>
              <li><a href="tel:+1234567890"><Phone size={14} /> +1 (234) 567-890</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Social</h4>
            <ul>
              <li><a href="#" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer">Dribbble</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BrandMachii. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

/* ────────────────────────────────────────────
   APP (Router)
   ──────────────────────────────────────────── */
function App() {
  return (
    <div className="app">
      <CustomCursor />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </div>
  );
}

export default App;
