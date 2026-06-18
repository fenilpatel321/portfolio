import { ArrowRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import styles from './Home.module.css';

const Home = () => {
  return (
    <section id="home" className={`section ${styles.homeSection}`}>
      {/* Animated Background blobs */}
      <div className={styles.bgBlob1}></div>
      <div className={styles.bgBlob2}></div>

      <div className={`container ${styles.homeContainer}`}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.p 
            className={styles.greeting}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Hello, I'm
          </motion.p>
          
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <span className="text-gradient">Fenil Patel</span>
          </motion.h1>
          
          <motion.h2 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            I am a{' '}
            <TypeAnimation
              sequence={[
                'React Developer',
                2000,
                'Frontend Enthusiast',
                2000,
                'UI/UX Designer',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className={styles.typewriter}
              repeat={Infinity}
            />
          </motion.h2>
          
          <motion.p 
            className={styles.description}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            I build responsive, pixel-perfect, and dynamic web experiences that wow users.
            Passionate about modern web technologies and creating beautiful UIs.
          </motion.p>
          
          <motion.div 
            className={styles.actionBtns}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <a href="#contact" className="btn btn-primary">
              Hire Me <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf" download className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              Download CV <Download size={18} />
            </a>
          </motion.div>

          <motion.div 
            className={styles.socialLinks}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="GitHub">
              <FaGithub size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:contact@example.com" className={styles.socialIcon} aria-label="Email">
              <Mail size={24} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          className={styles.imageContainer}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          <div className={styles.imageWrapper}>
            <div className={styles.blob}></div>
            <img 
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop" 
              alt="Developer workspace" 
              className={styles.profileImage} 
            />
            
            {/* Floating glass cards for visual flair */}
            <motion.div 
              className={`${styles.floatingCard} ${styles.cardReact} glass`}
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              ⚛️ React.js
            </motion.div>
            
            <motion.div 
              className={`${styles.floatingCard} ${styles.cardUI} glass`}
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            >
              🎨 UI/UX
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
