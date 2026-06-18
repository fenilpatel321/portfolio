import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';
import styles from './Projects.module.css';

const Projects = () => {
  const projectData = [
    {
      id: 1,
      title: 'Amazon/Flipkart UI Clone',
      description: 'A pixel-perfect, fully responsive e-commerce UI clone featuring a complex grid layout, product carousel, and a sleek cart interface. Built to demonstrate advanced CSS and React component structuring.',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800&auto=format&fit=crop',
      tags: ['ReactJS', 'Tailwind CSS', 'Framer Motion', 'Redux'],
      github: 'https://github.com',
      demo: 'https://example.com',
    },
    {
      id: 2,
      title: 'Real-time Weather App',
      description: 'A dynamic weather application using a third-party API. Features location-based weather fetching, 7-day forecast, dynamic backgrounds based on weather conditions, and a modern glassmorphic UI.',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=800&auto=format&fit=crop',
      tags: ['ReactJS', 'OpenWeather API', 'CSS Modules', 'Axios'],
      github: 'https://github.com',
      demo: 'https://example.com',
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Featured Projects
        </motion.h2>
        
        <motion.div 
          className={styles.projectGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {projectData.map((project) => (
            <motion.div key={project.id} className={`glass-card ${styles.projectCard}`} variants={itemVariants}>
              <div className={styles.imageWrapper}>
                <img src={project.image} alt={project.title} className={styles.projectImage} />
                <div className={styles.overlay}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} aria-label="GitHub Repo">
                    <FaGithub size={24} />
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} aria-label="Live Demo">
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.description}</p>
                <div className={styles.tags}>
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                
                <div className={styles.projectLinks}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    Code <FaGithub size={16} />
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    Live <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
