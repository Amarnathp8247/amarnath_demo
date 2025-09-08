import { Helmet } from 'react-helmet-async';
import { useState, useEffect, useRef } from 'react';
import { FiArrowRight, FiCheck, FiMail, FiPhone, FiMapPin, FiSend, FiClock } from 'react-icons/fi';
import { FaLinkedin, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import './Contact.css';
import { Link } from "react-router-dom";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState({});
  const sectionsRef = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all sections
    Object.values(sectionsRef.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const assignRef = (id) => (el) => {
    sectionsRef.current[id] = el;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length === 0) {
      setIsLoading(true);
      
      try {
        const response = await fetch('http://72.60.96.64:8000/api/v1/users/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          const result = await response.json();
          console.log('API Response:', result);
          setIsSubmitted(true);
          
          // Reset form after successful submission
          setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
          });
        } else {
          console.error('Server error:', response.status);
          setErrors({ submit: 'Failed to send message. Please try again later.' });
        }
      } catch (error) {
        console.error('Network error:', error);
        setErrors({ submit: 'Network error. Please check your connection and try again.' });
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <div className="contact-container">
      <Helmet>
        <title>Contact Us | Amarnath Tech</title>
        <meta
          name="description"
          content="Get in touch with Amarnath Tech. We'd love to hear from you and answer any questions you might have."
        />
      </Helmet>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">🚀</span>
            <span className="logo-text">Amar Nath</span>
          </div>
          <ul className="nav-menu">
            <li><a href="/">Home</a></li>
            <li><a href="/#services">Services</a></li>
            <li><a href="/#about">About</a></li>
            <li><a href="/#portfolio">Work</a></li>
            <li><a href="/#process">Process</a></li>
            <li><a href="/#testimonials">Testimonials</a></li>
            <li><a href="#contact" className="active">Contact</a></li>
          </ul>
        <Link to="/login" className='nav-cta'>Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="contact-hero" ref={assignRef('contactHero')}>
        <div className="container">
          <div className="contact-hero-content">
            <h1 className={`contact-title ${isVisible.contactHero ? 'animate-fade-in' : ''}`}>
              Get in <span className="text-highlight">Touch</span>
            </h1>
            <p className={`contact-subtitle ${isVisible.contactHero ? 'animate-fade-in-delay' : ''}`}>
              Have a project in mind or just want to say hello? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section id="contact" className="contact-content" ref={assignRef('contactContent')}>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2 className={`section-title ${isVisible.contactContent ? 'animate-fade-in' : ''}`}>
                Let's Start a Conversation
              </h2>
              <p className={`section-subtitle ${isVisible.contactContent ? 'animate-fade-in-delay' : ''}`}>
                We're here to answer any questions you may have and create effective solutions for your business.
              </p>
              
              <div className="info-cards">
                <div className={`info-card ${isVisible.contactContent ? 'animate-card' : ''}`} 
                     style={{ animationDelay: '0.1s' }}>
                  <div className="info-icon">
                    <FiMail />
                  </div>
                  <h3>Email Us</h3>
                  <p>info@amarnathtech.com</p>
                  <p>support@amarnathtech.com</p>
                </div>
                
                <div className={`info-card ${isVisible.contactContent ? 'animate-card' : ''}`} 
                     style={{ animationDelay: '0.2s' }}>
                  <div className="info-icon">
                    <FiPhone />
                  </div>
                  <h3>Call Us</h3>
                  <p>+1 (555) 123-4567</p>
                  <p>+1 (555) 987-6543</p>
                </div>
                
                <div className={`info-card ${isVisible.contactContent ? 'animate-card' : ''}`} 
                     style={{ animationDelay: '0.3s' }}>
                  <div className="info-icon">
                    <FiMapPin />
                  </div>
                  <h3>Visit Us</h3>
                  <p>123 Tech Avenue</p>
                  <p>San Francisco, CA 94107</p>
                </div>
                
                <div className={`info-card ${isVisible.contactContent ? 'animate-card' : ''}`} 
                     style={{ animationDelay: '0.4s' }}>
                  <div className="info-icon">
                    <FiClock />
                  </div>
                  <h3>Business Hours</h3>
                  <p>Monday - Friday: 9AM - 5PM</p>
                  <p>Weekend: Closed</p>
                </div>
              </div>
              
              <div className="social-section">
                <h3>Follow Us</h3>
                <div className="social-links">
                  <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
                  <a href="#" aria-label="Twitter"><FaTwitter /></a>
                  <a href="#" aria-label="Facebook"><FaFacebook /></a>
                  <a href="#" aria-label="Instagram"><FaInstagram /></a>
                </div>
              </div>
            </div>
            
            <div className="contact-form-section">
              <div className={`form-container ${isVisible.contactContent ? 'animate-fade-in-delay' : ''}`}>
                {isSubmitted ? (
                  <div className="success-message">
                    <div className="success-icon">✓</div>
                    <h2>Thank You!</h2>
                    <p>Your message has been successfully sent. We will contact you shortly.</p>
                    <button 
                      className="back-button"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'error' : ''}
                        placeholder="Your name"
                      />
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'error' : ''}
                        placeholder="Your email address"
                      />
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={errors.subject ? 'error' : ''}
                        placeholder="What is this regarding?"
                      />
                      {errors.subject && <span className="error-text">{errors.subject}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className={errors.message ? 'error' : ''}
                        rows="5"
                        placeholder="Your message..."
                      ></textarea>
                      {errors.message && <span className="error-text">{errors.message}</span>}
                    </div>

                    {errors.submit && <div className="error-message">{errors.submit}</div>}

                    <button 
                      type="submit" 
                      className="submit-button"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner"></span>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <FiSend className="btn-icon" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section" ref={assignRef('mapSection')}>
        <div className="container">
          <h2 className={`section-title ${isVisible.mapSection ? 'animate-fade-in' : ''}`}>Find Us Here</h2>
          <div className={`map-container ${isVisible.mapSection ? 'animate-fade-in-delay' : ''}`}>
            <div className="map-placeholder">
              <div className="map-overlay">
                <h3>Our Location</h3>
                <p>123 Tech Avenue, San Francisco, CA 94107</p>
                <button className="btn btn-primary">
                  Get Directions <FiArrowRight className="btn-icon" />
                </button>
              </div>
              <div className="map-image">
                <img 
                  src="https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                  alt="Map location" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" ref={assignRef('faqSection')}>
        <div className="container">
          <h2 className={`section-title ${isVisible.faqSection ? 'animate-fade-in' : ''}`}>Frequently Asked Questions</h2>
          <p className={`section-subtitle ${isVisible.faqSection ? 'animate-fade-in-delay' : ''}`}>
            Find answers to common questions about our services and processes.
          </p>
          
          <div className="faq-grid">
            {faqData.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${isVisible.faqSection ? 'animate-card' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta" ref={assignRef('cta')}>
        <div className="container">
          <div className={`cta-content ${isVisible.cta ? 'animate-cta' : ''}`}>
            <h2>Ready to Start Your Project?</h2>
            <p>Get in touch with our team to discuss how we can help you achieve your goals</p>
            <button className="btn btn-primary btn-large">
              Contact Us Today <FiArrowRight className="btn-icon" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Amarnath Tech</h3>
              <p>Innovative technology solutions for the modern business.</p>
              <div className="social-links">
                <a href="#">LinkedIn</a>
                <a href="#">Twitter</a>
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#">Web Development</a></li>
                <li><a href="#">Mobile Apps</a></li>
                <li><a href="#">Cloud Solutions</a></li>
                <li><a href="#">AI & ML</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>123 Tech Avenue</p>
              <p>San Francisco, CA 94107</p>
              <p>info@amarnathtech.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Amarnath Tech. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// FAQ Data
const faqData = [
  {
    question: "How long does it take to complete a project?",
    answer: "Project timelines vary based on complexity. A simple website might take 2-4 weeks, while complex applications can take 3-6 months or more. We provide detailed timelines after our initial consultation."
  },
  {
    question: "What is your pricing model?",
    answer: "We offer both fixed-price and time-and-materials pricing models depending on project requirements. We provide detailed quotes after understanding your specific needs."
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes, we offer comprehensive maintenance and support packages to ensure your solution continues to perform optimally after launch."
  },
  {
    question: "What technologies do you work with?",
    answer: "We work with a wide range of technologies including React, Node.js, Python, AWS, Azure, and more. We choose the best stack for each project's specific requirements."
  },
  {
    question: "Can you work with our existing team?",
    answer: "Absolutely! We often collaborate with in-house teams, providing specialized expertise where needed and integrating seamlessly with your workflow."
  },
  {
    question: "How do we get started?",
    answer: "Simply contact us through this form or give us a call. We'll schedule a free consultation to discuss your project and provide a detailed proposal."
  }
];