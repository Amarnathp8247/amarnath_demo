import { Helmet } from 'react-helmet-async';
import { useState, useEffect, useRef } from 'react';
import { FiArrowRight, FiCheck, FiUsers, FiGlobe, FiCode, FiServer, FiDatabase, FiLock, FiBarChart2, FiLayers, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaLightbulb, FaSketch, FaRocket, FaTools, FaHandshake, FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaGithub } from 'react-icons/fa';
import { IoMdAnalytics } from 'react-icons/io';
import { Link } from "react-router-dom";
import { MdDesignServices, MdSupport } from 'react-icons/md';
import './Homepage.css';

export default function Home() {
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

  return (
    <div className="home-container">
      <Helmet>
        <title>Amarnath Tech | Innovative Technology Solutions</title>
        <meta
          name="description"
          content="Amarnath Tech provides cutting-edge technology solutions, software development, and digital transformation services to businesses worldwide."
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
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#portfolio">Work</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
          <Link to="/login" className="nav-cta">Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
       <div  className="hero" ref={assignRef('home')}>
       <div className="hero-content">
          <h1 className={`hero-title ${isVisible.home ? 'animate-fade-in' : ''}`}>
            Transforming Ideas Into <span className="text-highlight">Digital Reality</span>
          </h1>
          <p className={`hero-subtitle ${isVisible.home ? 'animate-fade-in-delay' : ''}`}>
            We build innovative technology solutions that drive growth and efficiency for businesses worldwide.
          </p>
          <div className={`hero-buttons ${isVisible.home ? 'animate-fade-in-delay-2' : ''}`}>
            <Link to="/contact" className="btn btn-primary">
              Get Started <FiArrowRight className="btn-icon" />
            </Link>
            <a href="#services" className="btn btn-secondary">
              Learn More <FiArrowRight className="btn-icon" />
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
            <div className="shape shape-4"></div>
            <div className="shape shape-5"></div>
          </div>
          <div className={`hero-image-container ${isVisible.home ? 'animate-float' : ''}`}>
            <img 
              src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1011&q=80" 
              alt="Tech innovation" 
              className="hero-image"
            />
            <div className="floating-card card-1">
              <FiCode className="card-icon" />
              <p>Web Development</p>
            </div>
            <div className="floating-card card-2">
              <FiServer className="card-icon" />
              <p>Cloud Solutions</p>
            </div>
            <div className="floating-card card-3">
              <IoMdAnalytics className="card-icon" />
              <p>Data Analytics</p>
            </div>
          </div>
        </div>
       </div>
      </section>

      {/* Clients Section */}
      <section className="clients" ref={assignRef('clients')}>
        <div className="container">
          <h2 className="section-title">Trusted by Industry Leaders</h2>
          <div className="client-logos">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className={`client-logo ${isVisible.clients ? 'animate-float' : ''}`} 
                   style={{ animationDelay: `${item * 0.1}s` }}>
                <div className="logo-placeholder">Client {item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services" ref={assignRef('services')}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">Comprehensive technology solutions for your business</p>
          </div>
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <div 
                key={index} 
                className={`service-card ${isVisible.services ? 'animate-card' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}><FiCheck className="feature-check" /> {feature}</li>
                  ))}
                </ul>
                <a href="#contact" className="service-link">
                  Learn more <FiArrowRight />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about" ref={assignRef('about')}>
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">Innovating Since 2010</h2>
              <p>
                Amarnath Tech was founded with a vision to democratize technology and make cutting-edge 
                solutions accessible to businesses of all sizes. Our team of experts brings decades 
                of experience in software development, AI, cloud computing, and digital transformation.
              </p>
              <div className="stats">
                <div className="stat">
                  <h3>500+</h3>
                  <p>Projects Completed</p>
                </div>
                <div className="stat">
                  <h3>250+</h3>
                  <p>Happy Clients</p>
                </div>
                <div className="stat">
                  <h3>98%</h3>
                  <p>Client Retention</p>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                alt="Our team" 
              />
              <div className="experience-badge">
                <span>12+</span>
                <p>Years of Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="process" ref={assignRef('process')}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Process</h2>
            <p className="section-subtitle">How we deliver exceptional results</p>
          </div>
          <div className="process-steps">
            {processData.map((step, index) => (
              <div 
                key={index} 
                className={`process-step ${isVisible.process ? 'animate-process' : ''}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="step-visual">
                  <div className="step-number">0{index + 1}</div>
                  <div className="step-icon">
                    {step.icon}
                  </div>
                  {index < processData.length - 1 && (
                    <div className="step-connector"></div>
                  )}
                </div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <ul className="step-features">
                    {step.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio/Work Section */}
      <section id="portfolio" className="portfolio" ref={assignRef('portfolio')}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Work</h2>
            <p className="section-subtitle">See some of our successful projects</p>
          </div>
          <div className="portfolio-grid">
            {portfolioData.map((item, index) => (
              <div 
                key={index} 
                className={`portfolio-item ${isVisible.portfolio ? 'animate-portfolio' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="portfolio-image">
                  <img src={item.image} alt={item.title} />
                  <div className="portfolio-overlay">
                    <h3>{item.title}</h3>
                    <p>{item.category}</p>
                    <button className="portfolio-btn">View Project</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials" ref={assignRef('testimonials')}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle">Hear from businesses we've transformed</p>
          </div>
          <div className="testimonial-cards">
            {testimonialsData.map((testimonial, index) => (
              <div 
                key={index} 
                className={`testimonial-card ${isVisible.testimonials ? 'animate-testimonial' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="testimonial-content">
                  <div className="quote-icon">"</div>
                  <p>{testimonial.content}</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    <div className="avatar-placeholder"></div>
                  </div>
                  <div className="author-details">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.position}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team" ref={assignRef('team')}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">The talented people behind our success</p>
          </div>
          <div className="team-grid">
            {teamData.map((member, index) => (
              <div 
                key={index} 
                className={`team-member ${isVisible.team ? 'animate-team' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                  <div className="member-socials">
                    <a href="#"><FaLinkedin /></a>
                    <a href="#"><FaTwitter /></a>
                    <a href="#"><FaInstagram /></a>
                  </div>
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta" ref={assignRef('cta')}>
        <div className="container">
          <div className={`cta-content ${isVisible.cta ? 'animate-cta' : ''}`}>
            <h2>Ready to Transform Your Business?</h2>
            <p>Get in touch with our team to discuss how we can help you achieve your goals</p>
            <Link to="/contact" className="btn btn-primary btn-large">
              Contact Us Today <FiArrowRight className="btn-icon" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo-icon">🚀</span>
                <span className="logo-text">Amar Nath</span>
              </div>
              <p>Innovative technology solutions for the modern business.</p>
              <div className="social-links">
                <a href="#"><FaLinkedin /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaFacebook /></a>
                <a href="#"><FaInstagram /></a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">Mobile Apps</a></li>
                <li><a href="#services">Cloud Solutions</a></li>
                <li><a href="#services">AI & ML</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Info</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <FiMapPin />
                  <span>123 Tech Avenue, San Francisco, CA 94107</span>
                </div>
                <div className="contact-item">
                  <FiPhone />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <FiMail />
                  <span>info@amarnathtech.com</span>
                </div>
              </div>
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

// Data for services
const servicesData = [
  {
    icon: <FiCode className="service-icon-svg" />,
    title: "Web Development",
    description: "Custom web applications and responsive websites built with modern technologies.",
    features: ["Responsive Design", "E-commerce Solutions", "Progressive Web Apps"]
  },
  {
    icon: <FiGlobe className="service-icon-svg" />,
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps for iOS and Android devices.",
    features: ["iOS & Android", "Cross-Platform", "UI/UX Design"]
  },
  {
    icon: <FiServer className="service-icon-svg" />,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services for businesses of all sizes.",
    features: ["AWS/Azure/GCP", "Migration Services", "DevOps Implementation"]
  },
  {
    icon: <IoMdAnalytics className="service-icon-svg" />,
    title: "AI & Machine Learning",
    description: "Intelligent solutions powered by artificial intelligence and machine learning.",
    features: ["Predictive Analytics", "Natural Language Processing", "Computer Vision"]
  },
  {
    icon: <FiLock className="service-icon-svg" />,
    title: "Cybersecurity",
    description: "Comprehensive security assessments and protection for your digital assets.",
    features: ["Security Audits", "Penetration Testing", "24/7 Monitoring"]
  },
  {
    icon: <FiBarChart2 className="service-icon-svg" />,
    title: "Data Analytics",
    description: "Turn your data into actionable insights with our advanced analytics solutions.",
    features: ["Data Visualization", "Business Intelligence", "Custom Dashboards"]
  }
];

// Data for process
const processData = [
  {
    icon: <FaLightbulb className="process-icon" />,
    title: "Discovery",
    description: "We learn about your business, goals, and challenges to create a tailored solution.",
    features: ["Requirement Analysis", "Market Research", "Project Planning"]
  },
  {
    icon: <FaSketch className="process-icon" />,
    title: "Design",
    description: "Our designers create intuitive, user-friendly interfaces that align with your brand.",
    features: ["UI/UX Design", "Wireframing", "Prototyping"]
  },
  {
    icon: <FiCode className="process-icon" />,
    title: "Development",
    description: "Our developers build robust, scalable solutions using the latest technologies.",
    features: ["Agile Development", "Quality Assurance", "Continuous Integration"]
  },
  {
    icon: <FaRocket className="process-icon" />,
    title: "Deployment",
    description: "We carefully launch your solution and ensure everything works perfectly.",
    features: ["Staging Environment", "Performance Testing", "Go-Live Support"]
  },
  {
    icon: <MdSupport className="process-icon" />,
    title: "Support",
    description: "We provide ongoing maintenance and support to keep your solution running smoothly.",
    features: ["24/7 Monitoring", "Regular Updates", "Technical Support"]
  }
];

// Data for portfolio
const portfolioData = [
  {
    title: "E-commerce Platform",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    title: "Finance Dashboard",
    category: "Data Visualization",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    title: "Health & Fitness App",
    category: "Mobile Development",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  }
];

// Data for testimonials
const testimonialsData = [
  {
    content: "Amarnath Tech transformed our outdated systems into a streamlined digital platform that has increased our productivity by 40%.",
    name: "Sarah Johnson",
    position: "CEO",
    company: "NexGen Solutions"
  },
  {
    content: "Their team's expertise in cloud migration helped us reduce costs while improving scalability and performance.",
    name: "Michael Chen",
    position: "CTO",
    company: "InnoTech Industries"
  },
  {
    content: "The mobile app they developed for us has received overwhelming positive feedback from our customers.",
    name: "Jessica Williams",
    position: "Marketing Director",
    company: "UrbanFit"
  }
];

// Data for team
const teamData = [
  {
    name: "Alex Morgan",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
  },
  {
    name: "Samantha Lee",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80"
  },
  {
    name: "David Kim",
    role: "Lead Developer",
    image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1332&q=80"
  },
  {
    name: "Maria Rodriguez",
    role: "UX Designer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=761&q=80"
  }
];