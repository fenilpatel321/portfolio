import { useState } from 'react';
import { Send, MapPin, Mail, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email address is invalid';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      const formDataObj = new FormData(e.target);
      formDataObj.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);
      formDataObj.append("from_name", "Portfolio Website");
      
      // Add Submission Date & Time dynamically
      const currentDateTime = new Date().toLocaleString();
      formDataObj.append("Submission Date & Time", currentDateTime);

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formDataObj
        });

        const data = await response.json();

        if (data.success) {
          toast.success('Message sent successfully!');
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          console.error("Form error:", data);
          toast.error('Failed to send message. Please try again.');
        }
      } catch (error) {
        console.error("Submission failed:", error);
        toast.error('Something went wrong. Please check your connection.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section id="contact" className="section">
      <Toaster position="bottom-right" reverseOrder={false} />
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Get In Touch
        </motion.h2>
        
        <div className={styles.contactContainer}>
          <motion.div 
            className={styles.contactInfo}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Let's talk about everything!</h3>
            <p className={styles.contactDesc}>
              Don't like forms? Send me an email. 👋
            </p>
            
            <div className={styles.infoItems}>
              <div className={`glass-card ${styles.infoItem}`}>
                <div className={styles.iconBox}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>fenilpatel0807@gmail.com</p>
                </div>
              </div>

              <div className={`glass-card ${styles.infoItem}`}>
                <div className={styles.iconBox}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Gujarat, India</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className={`glass-card ${styles.contactFormWrapper}`}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.form 
              onSubmit={handleSubmit} 
              className={styles.form}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className={styles.formGroup}>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`${styles.formInput} ${errors.name ? styles.inputError : ''}`}
                  placeholder="Your name"
                />
                {errors.name && <span className={styles.formError}>{errors.name}</span>}
              </div>
              
              <div className={styles.formGroup}>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${styles.formInput} ${errors.email ? styles.inputError : ''}`}
                  placeholder="Your email"
                />
                {errors.email && <span className={styles.formError}>{errors.email}</span>}
              </div>

              <div className={styles.formGroup}>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`${styles.formInput} ${errors.subject ? styles.inputError : ''}`}
                  placeholder="Subject"
                />
                {errors.subject && <span className={styles.formError}>{errors.subject}</span>}
              </div>
              
              <div className={styles.formGroup}>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className={`${styles.formTextarea} ${errors.message ? styles.inputError : ''}`}
                  placeholder="Your message"
                ></textarea>
                {errors.message && <span className={styles.formError}>{errors.message}</span>}
              </div>
              
              <button 
                type="submit" 
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className={styles.spinner} />
                    Sending...
                  </>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
