import React, { useState, useEffect } from 'react';

/** 
 * React Component: Navbar
 * Role: Navigation and Branding
 */
const Navbar = () => {
    const [scrolled, setScrolled] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={scrolled ? 'scrolled' : ''}>
            <div className="container">
                <nav>
                    <a href="#" className="logo">
                        <img src="assets/images/logo.png" alt="Mexant" />
                    </a>
                    <ul className="nav-links">
                        <li><a href="#top">Home</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#calculator">Plan</a></li>
                        <li><a href="#testimonials">Reviews</a></li>
                        <li><a href="#" className="btn btn-secondary">Support</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

/** 
 * React Component: HeroSlider
 * Role: Primary Carousel with animated transitions
 */
const HeroSlider = () => {
    const [current, setCurrent] = useState(0);

    const slides = [
        {
            bg: 'assets/images/slide-01.jpg',
            title: <span>Get <em>ready</em> for your business & upgrade <em>all aspects</em></span>,
            desc: "Experience the next generation of financial management with Mexant. Our platform provides cutting-edge tools for crypto investments and business scaling.",
            btns: [
                { text: 'Discover More', link: '#services', type: 'primary' },
                { text: 'About Us', link: '#about', type: 'secondary' }
            ]
        },
        {
            bg: 'assets/images/slide-02.jpg',
            title: <span><em>Digital</em> Currency for you & Best <em>Crypto</em> Tips</span>,
            desc: "Master the crypto market with our expert analysis and real-time data integration. Mexant helps you make informed decisions in the evolving digital landscape.",
            btns: [
                { text: 'Our Expertise', link: '#services', type: 'primary' },
                { text: 'Calculate Profit', link: '#calculator', type: 'secondary' }
            ]
        },
        {
            bg: 'assets/images/slide-03.jpg',
            title: <span>Best One in Town & Crypto <em>Services</em></span>,
            desc: "Join thousands of successful entrepreneurs using Mexant to power their fintech ventures. We provide the infrastructure you need to succeed.",
            btns: [
                { text: 'Our Clients', link: '#testimonials', type: 'primary' },
                { text: 'Get a Plan', link: '#calculator', type: 'secondary' }
            ]
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const nextSlide = () => setCurrent((current + 1) % slides.length);
    const prevSlide = () => setCurrent((current - 1 + slides.length) % slides.length);

    return (
        <section className="hero" id="top">
            <div className="slider-container">
                {slides.map((slide, index) => (
                    <div key={index} 
                         className={`slide ${index === current ? 'active' : ''}`}
                         style={{ backgroundImage: `url(${slide.bg})` }}>
                        <div className="slide-overlay"></div>
                        <div className="container">
                            <div className="hero-content">
                                <h1>{slide.title}</h1>
                                <p>{slide.desc}</p>
                                <div className="hero-btns">
                                    {slide.btns.map((btn, bIndex) => (
                                        <a key={bIndex} href={btn.link} className={`btn btn-${btn.type}`}>{btn.text}</a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="slider-nav">
                {slides.map((_, index) => (
                    <div key={index} 
                         className={`nav-dot ${index === current ? 'active' : ''}`}
                         onClick={() => setCurrent(index)}></div>
                ))}
            </div>

            <div className="slider-arrows">
                <div className="arrow prev" onClick={prevSlide}><i className="fas fa-chevron-left"></i></div>
                <div className="arrow next" onClick={nextSlide}><i className="fas fa-chevron-right"></i></div>
            </div>
        </section>
    );
};

/** 
 * React Component: ServiceCard
 * Role: individual service display with glass effect
 */
const ServiceCard = ({ icon, title, description }) => (
    <div className="service-card glass">
        <i className={icon}></i>
        <h4>{title}</h4>
        <p>{description}</p>
    </div>
);

/** 
 * React Component: Services
 * Role: Section container for our offerings
 */
const Services = () => (
    <section className="services" id="services">
        <div className="container">
            <div className="section-title">
                <h6>Our Services</h6>
                <h2>What We Offer</h2>
            </div>
            <div className="services-grid">
                <ServiceCard icon="fas fa-archive" title="Premium Templates" description="Access high-quality website layouts built with the latest technologies." />
                <ServiceCard icon="fas fa-cloud" title="Cloud Solutions" description="Scale your business infrastructure with our robust cloud computing services." />
                <ServiceCard icon="fas fa-charging-station" title="Dynamic Design" description="Engage your users with modern, responsive, and interactive interfaces." />
                <ServiceCard icon="fas fa-suitcase" title="Business Strategy" description="Get expert advice on growing your startup and managing investments." />
                <ServiceCard icon="fas fa-archway" title="Global Reach" description="Expand your company to international markets with our support networks." />
                <ServiceCard icon="fas fa-puzzle-piece" title="Fintech Integration" description="Seamlessly integrate digital currency and payment gateways into your app." />
            </div>
        </div>
    </section>
);

/** 
 * React Component: AboutTabs
 * Role: Interactive tab system for company data
 */
const AboutTabs = () => {
    const [activeTab, setActiveTab] = useState('design');

    const tabs = {
        design: [
            { title: 'Website Redesign', budget: '$1.5k - $2.2k', deadline: 'Dec 12, 2026', client: 'Web Biz' },
            { title: 'Portal Renovation', budget: '$2.5k - $3.6k', deadline: 'Dec 10, 2026', client: 'Online Ads' }
        ],
        graphics: [
            { title: 'Logo Branding', budget: '$0.5k - $1.2k', deadline: 'Nov 24, 2026', client: 'Media One' },
            { title: 'UI/UX Design', budget: '$3.5k - $5.6k', deadline: 'Nov 18, 2026', client: 'Tech Hub' }
        ],
        coding: [
            { title: 'API Integration', budget: '$4.5k - $6.2k', deadline: 'Oct 12, 2026', client: 'Node.js' },
            { title: 'Database Optimization', budget: '$2.5k - $4.6k', deadline: 'Oct 10, 2026', client: 'PostgreSQL' }
        ]
    };

    return (
        <section className="about" id="about">
            <div className="container">
                <div className="section-title">
                    <h6>About Us</h6>
                    <h2>Know Us Better</h2>
                </div>
                <div className="about-container">
                    <div className="tabs-container glass">
                        <div className="tab-menu">
                            <button className={`tab-btn ${activeTab === 'design' ? 'active' : ''}`} onClick={() => setActiveTab('design')}>Web Design</button>
                            <button className={`tab-btn ${activeTab === 'graphics' ? 'active' : ''}`} onClick={() => setActiveTab('graphics')}>Graphics</button>
                            <button className={`tab-btn ${activeTab === 'coding' ? 'active' : ''}`} onClick={() => setActiveTab('coding')}>Web Coding</button>
                        </div>
                        <div className="tab-content active">
                            <table className="data-table">
                                <thead>
                                    <tr><th>Project Title</th><th>Budget</th><th>Deadline</th><th>Client</th></tr>
                                </thead>
                                <tbody>
                                    {tabs[activeTab].map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.title}</td>
                                            <td>{item.budget}</td>
                                            <td>{item.deadline}</td>
                                            <td>{item.client}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="right-content">
                        <h4>Share your vision with us</h4>
                        <p>We are a team of passionate developers and designers dedicated to bringing your ideas to life. Our expertise in blockchain and modern web technologies ensures your project stays ahead of the curve.</p>
                        <a href="#" className="btn btn-primary">Discover More</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

/** 
 * React Component: CalculatorForm
 * Role: Managed form for financial planning
 */
const CalculatorForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', reason: 'Online Banking' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you ${formData.name}! Your request has been received.`);
        setFormData({ name: '', email: '', reason: 'Online Banking' });
    };

    return (
        <section className="calculator" id="calculator">
            <div className="container">
                <div className="calc-grid">
                    <div className="calc-image">
                        <img src="assets/images/calculator-image.png" alt="Calculator" className="glass" style={{ width: '100%', borderRadius: '20px' }} />
                    </div>
                    <div className="calc-form glass">
                        <div className="section-title" style={{ textAlign: 'left', marginBottom: '2rem', marginTop: '0' }}>
                            <h6>Your Freedom</h6>
                            <h4>Financial Plan</h4>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Your Name</label>
                                    <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                                </div>
                                <div className="form-group">
                                    <label>Your Email</label>
                                    <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Reason for Inquiry</label>
                                <select value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})}>
                                    <option>Online Banking</option>
                                    <option>Financial Control</option>
                                    <option>Yearly Profit</option>
                                    <option>Crypto Investment</option>
                                </select>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Now</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

/** 
 * React Component: Footer
 * Role: Copyright and Social Links
 */
const Footer = () => (
    <footer>
        <div className="container">
            <p>Copyright © 2026 Mexant Co., Ltd. All Rights Reserved.</p>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>Replicated with ❤️ by Antigravity (React Version)</p>
        </div>
    </footer>
);

/** 
 * React Component: Main App
 * Role: Root component assembling the layout
 */
const App = () => {
    return (
        <div id="react-root">
            <Navbar />
            <main>
                <HeroSlider />
                <Services />
                <AboutTabs />
                <CalculatorForm />
                <Footer />
            </main>
        </div>
    );
};

export default App;
