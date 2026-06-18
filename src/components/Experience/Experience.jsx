import { Briefcase, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Experience.module.css';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'Frontend Developer Intern',
      company: 'Tech Solutions Inc.',
      duration: 'Jan 2024 - Present',
      description: 'Developing responsive user interfaces using ReactJS, Redux, and Tailwind CSS. Collaborating with cross-functional teams to deliver high-quality web applications.',
    },
    {
      id: 2,
      role: 'Web Development Trainee',
      company: 'Coding Academy',
      duration: 'Jun 2023 - Dec 2023',
      description: 'Learned full-stack web development principles. Built several full-stack projects using MERN stack and acquired deep understanding of modern web architectures.',
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My Experience
        </motion.h2>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id} 
              className={styles.timelineItem}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className={styles.timelineDot}>
                <Briefcase size={20} />
              </div>
              <div className={`glass-card ${styles.timelineContent}`}>
                <h3 className={styles.role}>{exp.role}</h3>
                <h4 className={styles.company}>{exp.company}</h4>
                <div className={styles.duration}>
                  <Calendar size={16} />
                  <span>{exp.duration}</span>
                </div>
                <p className={styles.description}>{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
