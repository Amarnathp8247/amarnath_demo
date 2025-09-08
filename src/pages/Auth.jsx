import { Helmet } from 'react-helmet-async';
import { useState, useEffect, useRef } from 'react';
import { FiArrowRight, FiCheck, FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaGithub } from 'react-icons/fa';
import './Auth.css';
import { Link } from "react-router-dom";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
   
    password: '',
    confirmPassword: '',
    city: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState({});
  const [apiError, setApiError] = useState('');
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

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({
      name: '',
      email: '',
      mobile: '',
    
      password: '',
      confirmPassword: '',
      city: '',
      rememberMe: false
    });
    setErrors({});
    setApiError('');
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
    
    // Clear API error when user types
    if (apiError) {
      setApiError('');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!isLogin) {
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      }
      
      if (!formData.mobile.trim()) {
        newErrors.mobile = 'Mobile number is required';
      } else if (!/^\d{10}$/.test(formData.mobile)) {
        newErrors.mobile = 'Mobile number must be 10 digits';
      }
      
     
      
      if (!formData.city.trim()) {
        newErrors.city = 'City is required';
      }
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleLogin = async () => {
    try {
      const response = await fetch('http://72.60.96.64:8000/api/v1/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Save token to localStorage or context
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        setIsLoading(false);
        setIsSubmitted(true);
        setFormData({
          ...formData,
          password: ''
        });
      } else {
        setApiError(data.message || 'Login failed');
        setIsLoading(false);
      }
    } catch (error) {
      setApiError('Network error. Please try again.');
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      const response = await fetch('http://72.60.96.64:8000/api/v1/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
         
          password: formData.password,
          city: formData.city
        })
      });

      const data = await response.json();

      if (response.ok) {
        setIsLoading(false);
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          mobile: '',
          password: '',
          confirmPassword: '',
          city: '',
          rememberMe: false
        });
      } else {
        setApiError(data.message || 'Registration failed');
        setIsLoading(false);
      }
    } catch (error) {
      setApiError('Network error. Please try again.');
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length === 0) {
      setIsLoading(true);
      setApiError('');
      
      if (isLogin) {
        await handleLogin();
      } else {
        await handleRegister();
      }
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <div className="auth-container">
      <Helmet>
        <title>{isLogin ? 'Login' : 'Sign Up'} | Amarnath Tech</title>
        <meta
          name="description"
          content={`${isLogin ? 'Login to your Amarnath Tech account' : 'Create a new account with Amarnath Tech'}`}
        />
      </Helmet>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">🚀</span>
            <span className="logo-text">Amar Nath</span>
          </div>
         
        </div>
      </nav>

      {/* Auth Content */}
      <section className="auth-content" ref={assignRef('authContent')}>
        <div className="container">
          <div className="auth-grid">
            <div className="auth-visual">
              <div className={`auth-illustration ${isVisible.authContent ? 'animate-float' : ''}`}>
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" 
                  alt="Authentication" 
                />
                <div className="floating-shapes">
                  <div className="shape shape-1"></div>
                  <div className="shape shape-2"></div>
                  <div className="shape shape-3"></div>
                </div>
              </div>
              <div className="auth-features">
                <h2 className={`${isVisible.authContent ? 'animate-fade-in' : ''}`}>
                  {isLogin ? 'Welcome Back!' : 'Join Us Today'}
                </h2>
                <ul className={`${isVisible.authContent ? 'animate-fade-in-delay' : ''}`}>
                  <li><FiCheck /> Access to all services</li>
                  <li><FiCheck /> Priority support</li>
                  <li><FiCheck /> Exclusive resources</li>
                  <li><FiCheck /> Regular updates</li>
                </ul>
              </div>
            </div>
            
            <div className="auth-form-section">
              <div className={`form-container ${isVisible.authContent ? 'animate-fade-in-delay' : ''}`}>
                <div className="form-header">
                  <h2>{isLogin ? 'Sign In to Your Account' : 'Create Your Account'}</h2>
                  <p>
                    {isLogin 
                      ? 'Enter your credentials to access your account' 
                      : 'Fill in your details to create an account'
                    }
                  </p>
                </div>
                
                {apiError && (
                  <div className="api-error">
                    {apiError}
                  </div>
                )}
                
                {isSubmitted ? (
                  <div className="success-message">
                    <div className="success-icon">✓</div>
                    <h2>Success!</h2>
                    <p>
                      {isLogin 
                        ? 'You have successfully logged in.' 
                        : 'Your account has been created successfully.'
                      }
                    </p>
                    <button 
                      className="back-button"
                      onClick={() => {
                        setIsSubmitted(false);
                        if (isLogin) {
                          // Redirect to dashboard or home page
                          window.location.href = '/';
                        }
                      }}
                    >
                      {isLogin ? 'Go to Dashboard' : 'Continue'}
                    </button>
                  </div>
                ) : (
                  <form className="auth-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                      <>
                        <div className="form-group">
                          <label htmlFor="name">Full Name</label>
                          <div className="input-with-icon">
                            <FiUser className="input-icon" />
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              className={errors.name ? 'error' : ''}
                              placeholder="Your full name"
                            />
                          </div>
                          {errors.name && <span className="error-text">{errors.name}</span>}
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="mobile">Mobile Number</label>
                          <div className="input-with-icon">
                            <FiPhone className="input-icon" />
                            <input
                              type="tel"
                              id="mobile"
                              name="mobile"
                              value={formData.mobile}
                              onChange={handleChange}
                              className={errors.mobile ? 'error' : ''}
                              placeholder="Your mobile number"
                              maxLength="10"
                            />
                          </div>
                          {errors.mobile && <span className="error-text">{errors.mobile}</span>}
                        </div>
                        
                       
                        
                        <div className="form-group">
                          <label htmlFor="city">City</label>
                          <div className="input-with-icon">
                            <FiMapPin className="input-icon" />
                            <input
                              type="text"
                              id="city"
                              name="city"
                              value={formData.city}
                              onChange={handleChange}
                              className={errors.city ? 'error' : ''}
                              placeholder="Your city"
                            />
                          </div>
                          {errors.city && <span className="error-text">{errors.city}</span>}
                        </div>
                      </>
                    )}
                    
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <div className="input-with-icon">
                        <FiMail className="input-icon" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={errors.email ? 'error' : ''}
                          placeholder="your.email@example.com"
                        />
                      </div>
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="password">Password</label>
                      <div className="input-with-icon">
                        <FiLock className="input-icon" />
                        <input
                          type={showPassword ? "text" : "password"}
                          id="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          className={errors.password ? 'error' : ''}
                          placeholder="Enter your password"
                        />
                        <button 
                          type="button" 
                          className="password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FiEyeOff /> : <FiEye />}
                        </button>
                      </div>
                      {errors.password && <span className="error-text">{errors.password}</span>}
                    </div>
                    
                    {!isLogin && (
                      <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <div className="input-with-icon">
                          <FiLock className="input-icon" />
                          <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={errors.confirmPassword ? 'error' : ''}
                            placeholder="Confirm your password"
                          />
                        </div>
                        {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                      </div>
                    )}
                    
                    {isLogin && (
                      <div className="form-options">
                        <label className="checkbox-container">
                          <input
                            type="checkbox"
                            name="rememberMe"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                          />
                          <span className="checkmark"></span>
                          Remember me
                        </label>
                        {/* <a href="#" className="forgot-password">Forgot password?</a> */}
                      </div>
                    )}
                    
                    <button 
                      type="submit" 
                      className="submit-button"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner"></span>
                          {isLogin ? 'Signing In...' : 'Creating Account...'}
                        </>
                      ) : (
                        <>
                          {isLogin ? 'Sign In' : 'Create Account'} <FiArrowRight className="btn-icon" />
                        </>
                      )}
                    </button>
                    
                  
                   
                    
                    <div className="auth-switch">
                      <p>
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <button type="button" onClick={toggleForm}>
                          {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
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
                <a href="#"><FaLinkedin /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaFacebook /></a>
                <a href="#"><FaInstagram /></a>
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