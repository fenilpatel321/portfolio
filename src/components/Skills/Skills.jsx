import { FaReact, FaHtml5, FaCss3Alt, FaGithub } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss } from 'react-icons/si';
import { motion } from 'framer-motion';
import styles from './Skills.module.css';

const Skills = () => {
  const skills = [
    { name: 'ReactJS', icon: <FaReact />, color: '#61dafb', level: 90 },
    { name: 'JavaScript', icon: <SiJavascript />, color: '#f7df1e', level: 85 },
    { name: 'HTML', icon: <FaHtml5 />, color: '#e34f26', level: 95 },
    { name: 'CSS', icon: <FaCss3Alt />, color: '#1572b6', level: 90 },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#38bdf8', level: 80 },
    { name: 'Git & GitHub', icon: <FaGithub />, color: '#ffffff', level: 85 }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My Skills
        </motion.h2>
        
        <motion.div 
          className={styles.skillsGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index} 
              className={`glass-card ${styles.skillCard}`}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className={styles.skillHeader}>
                <div 
                  className={styles.iconWrapper} 
                  style={{ color: skill.color, boxShadow: `0 0 15px ${skill.color}40` }}
                >
                  {skill.icon}
                </div>
                <h3 className={styles.skillName}>{skill.name}</h3>
                <span className={styles.skillLevelText}>{skill.level}%</span>
              </div>
              
              <div className={styles.progressBarContainer}>
                <motion.div 
                  className={styles.progressBar}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                  style={{ background: skill.color, boxShadow: `0 0 10px ${skill.color}80` }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
