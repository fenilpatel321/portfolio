import { BookOpen, Target, Award, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>
        
        <motion.div 
          className={styles.bentoGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Main Intro Card */}
          <motion.div className={`glass-card ${styles.bentoItem} ${styles.mainIntro}`} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <Code2 className={styles.icon} size={28} />
              <h3>Professional Introduction</h3>
            </div>
            <p className={styles.paragraph}>
              Hello! I'm Fenil Patel, a passionate web developer with a keen eye for design and a drive for creating intuitive, dynamic user experiences. I thrive in environments where I can learn new technologies and apply them to solve complex problems, creating pixel-perfect and accessible applications.
            </p>
          </motion.div>

          {/* Education Card */}
          <motion.div className={`glass-card ${styles.bentoItem}`} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <BookOpen className={styles.icon} size={28} />
              <h3>Education</h3>
            </div>
            <div className={styles.eduItem}>
              <h4>B.Tech in Computer Science</h4>
              <p className={styles.eduDate}>2022 - 2026</p>
              <p className={styles.eduDesc}>Focusing on Web Technologies, Data Structures, and Software Engineering.</p>
            </div>
          </motion.div>

          {/* Career Goals Card */}
          <motion.div className={`glass-card ${styles.bentoItem}`} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <Target className={styles.icon} size={28} />
              <h3>Career Goals</h3>
            </div>
            <ul className={styles.list}>
              <li>Become a Full Stack Expert</li>
              <li>Contribute to Open Source</li>
              <li>Build products that impact millions</li>
            </ul>
          </motion.div>

          {/* Highlights Card */}
          <motion.div className={`glass-card ${styles.bentoItem} ${styles.highlights}`} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <Award className={styles.icon} size={28} />
              <h3>Personal Highlights</h3>
            </div>
            <div className={styles.statsContainer}>
              <div className={styles.statBox}>
                <h4 className={styles.statNumber}>10+</h4>
                <p className={styles.statLabel}>Projects Built</p>
              </div>
              <div className={styles.statBox}>
                <h4 className={styles.statNumber}>5+</h4>
                <p className={styles.statLabel}>Hackathons</p>
              </div>
              <div className={styles.statBox}>
                <h4 className={styles.statNumber}>100%</h4>
                <p className={styles.statLabel}>Commitment</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
