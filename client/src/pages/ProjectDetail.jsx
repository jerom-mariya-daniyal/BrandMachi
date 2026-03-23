import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import CustomCursor from '../components/CustomCursor';

function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`http://localhost:5001/api/projects/${id}`)
      .then(res => res.json())
      .then(data => { setProject(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [id]);

  if (loading) {
    return (
      <div className="project-loading">
        <div className="project-loading-spinner" />
      </div>
    );
  }

  if (!project || project.error) {
    return (
      <div className="project-not-found">
        <h2>Project not found</h2>
        <Link to="/" className="project-back-btn"><ArrowLeft size={18} /> Back to Home</Link>
      </div>
    );
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  return (
    <div className="project-detail">
      <CustomCursor />

      {/* Back Navigation */}
      <motion.nav
        className="project-nav"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" className="project-back-btn">
          <ArrowLeft size={18} /> Back
        </Link>
      </motion.nav>

      {/* Hero Banner */}
      <motion.div
        className="project-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img src={project.imageUrl} alt={project.title} />
        <div className="project-hero-overlay" />
      </motion.div>

      {/* Project Header */}
      <motion.div
        className="project-header"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <motion.div className="project-meta-row" variants={fadeUp}>
          <span className="project-meta-tag">{project.category}</span>
          <span className="project-meta-tag">{project.year}</span>
          <span className="project-meta-tag">Client: {project.client}</span>
        </motion.div>
        <motion.h1 className="project-title" variants={fadeUp}>
          {project.title}
        </motion.h1>
        <motion.p className="project-description" variants={fadeUp}>
          {project.description}
        </motion.p>
      </motion.div>

      {/* Challenge & Solution */}
      <motion.div
        className="project-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.div className="project-block" variants={fadeUp}>
          <h3 className="project-block-label">/ The Challenge</h3>
          <p>{project.challenge}</p>
        </motion.div>
        <motion.div className="project-block" variants={fadeUp}>
          <h3 className="project-block-label">/ The Solution</h3>
          <p>{project.solution}</p>
        </motion.div>
      </motion.div>

      {/* Tech Stack */}
      <motion.div
        className="project-techstack"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.h3 className="project-block-label" variants={fadeUp}>/ Tools & Technologies</motion.h3>
        <motion.div className="project-tech-tags" variants={fadeUp}>
          {project.techStack?.map((tech) => (
            <span key={tech} className="project-tech-tag">{tech}</span>
          ))}
        </motion.div>
      </motion.div>

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <motion.div
          className="project-gallery"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.h3 className="project-block-label" variants={fadeUp}>/ Project Gallery</motion.h3>
          <div className="project-gallery-grid">
            {project.gallery.map((img, i) => (
              <motion.div key={i} className="project-gallery-item" variants={fadeUp}>
                <img src={img} alt={`${project.title} — ${i + 1}`} loading="lazy" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* CTA */}
      <motion.div
        className="project-cta"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2>Like what you see?</h2>
        <p>Let's create something extraordinary together.</p>
        <Link to="/#contact" className="project-cta-btn">
          Start a Project <ArrowUpRight size={18} />
        </Link>
      </motion.div>
    </div>
  );
}

export default ProjectDetail;
