import React from 'react';
import { Helmet } from 'react-helmet-async';
import './StudyMaterialsPage.css'; // Reusing existing styles
import './AboutPage.css'; // New CSS file for About page specific styles
import Breadcrumbs from '../common/Breadcrumbs';
import AnimatedButton from '../common/AnimatedButton';
import { getCanonicalUrl } from '../../utils/seoUtils';

const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      <Helmet>
        <title>About SPECTRUM Education | Our Story & Mission</title>
        <meta name="description" content="Learn about SPECTRUM Education, part of Pyramid Academy. Established in 2006, we've trained over 10,000 students in academic and communication skills." />
        <meta name="keywords" content="SPECTRUM education, Pyramid Academy, about us, educational institute, coaching center vellore, english classes vellore" />
        <link rel="canonical" href={getCanonicalUrl("/about")} />
      </Helmet>
      
      <div className="container py-4">
        <Breadcrumbs 
          customPaths={[
            { path: '/about', label: 'About' }
          ]} 
        />
        
        <div className="page-header">
          <h1>About Spectrum</h1>
          <p className="text-muted mb-0">
            <b style={{ color: '#2a50a2' }}>Spectrum</b> is the academic wing of <b  style={{ color: '#f8931f' }}>Pyramid Academy</b>, offering focused coaching for NEET, IIT-JEE, and Board exams.
          </p>
        </div>
        
        <div className="section about-overview">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
              <h2 className="text-end">
                <span style={{ color: '#000' }}>Our</span> <span>Story</span>
              </h2>
              <p className="text-justify">
                <b style={{ color: '#2a50a2' }}>Spectrum</b> by <b  style={{ color: '#2a50a2' }}>Pyramid Academy</b> was established in 2006 and has become a premier training institute 
                in Vellore and Katpadi. With over <strong>12+ years of experience</strong> and having trained more than
                {' '}<strong>10,000+ students</strong>, we specialize in offering programs that foster communication, 
                academic achievement, and self-confidence.
              </p>
              <p className="text-justify">
                Our journey has been defined by our commitment to empowering individuals through skill-based education, 
                focusing on fluency in English and academic performance in core subjects like Maths, Physics, Chemistry, 
                and Biology.
              </p>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="image-container">
                <img src="/images/story.webp" alt="Spectrum by Pyramid Academy Campus" className="img-fluid rounded" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="section mission-vision">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="image-container">
                <img src="/images/vision.webp" alt="Spectrum Vision" className="img-fluid rounded" />
              </div>
            </div>
            <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
              <h2 className="text-left">
                <span style={{ color: '#000' }}>Our</span> <span>Vision</span>
              </h2>
              <p className="text-justify">
                To empower individuals through skill-based education, focusing on fluency in English and academic 
                performance in core subjects like Maths, Physics, Chemistry, and Biology.
              </p>
              <p className="text-justify">
                We strive to create an environment where students can develop both academic excellence and 
                essential life skills, preparing them for success in their educational journey and beyond.
              </p>
            </div>
          </div>
        </div>
        
        <div className="section why-spectrum">
          <h2 className="text-center">
            <span style={{ color: '#000' }}>Why</span> Choose Us?
          </h2>
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-3">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="fas fa-chalkboard-teacher"></i>
                </div>
                <h3>Effective Training Methods</h3>
                <p className="mb-0">Customized training approaches tailored to individual learning needs</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-3">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="fas fa-user-graduate"></i>
                </div>
                <h3>Expert Trainers</h3>
                <p className="mb-0">Learn from experienced and efficient educators passionate about student success</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-3">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="fas fa-hands-helping"></i>
                </div>
                <h3>Hands-on Learning</h3>
                <p className="mb-0">Live classes, assessments, and interactive discussions to reinforce concepts</p>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 mb-3">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="fas fa-smile"></i>
                </div>
                <h3>Supportive Environment</h3>
                <p className="mb-0">Friendly and encouraging atmosphere that promotes learning and growth</p>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 mb-3">
              <div className="feature-item">
                <div className="feature-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <h3>Flexible Scheduling</h3>
                <p className="mb-0">Convenient batch timings to accommodate various student needs and schedules</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="section our-locations">
          <h2 className="text-center">
            <span style={{ color: '#000' }}>Our</span> Locations
          </h2>
          <div className="row">
            <div className="col-md-6 mb-3">
              <div className="location-card">
                <h3>Vellore</h3>
                <p className="mb-0">Officer's Line, City Centre, Opp. Voorhees School</p>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="location-card">
                <h3>Katpadi</h3>
                <p className="mb-0">Jagannathan Nagar, Gandhi Nagar, Near Auxilium College</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="section achievements">
          <h2 className="text-center">
            <span style={{ color: '#000' }}>Our</span> Achievements
          </h2>
          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="stat-card">
                <div className="stat-value">2006</div>
                <div className="stat-label">Year Established</div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="stat-card">
                <div className="stat-value">12+</div>
                <div className="stat-label">Years of Experience</div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="stat-card">
                <div className="stat-value">10,000+</div>
                <div className="stat-label">Students Trained</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="section cta-section">
          <div className="cta-content text-center">
            <h2 style={{ color: 'black', fontSize: '1.3rem', fontWeight: 'bold' }}>Join the Spectrum by <b style={{ color: '#2a50a2' }}>Pyramid Academy</b> Family</h2>
            <p className="text-muted mb-4">Transform your academic journey with our expert guidance and proven success record</p>
            <AnimatedButton 
              text="Contact Us Today" 
              href="/contact"
              className="contact-us-about-btn"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage; 