import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import Button from './Button';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-primary)', color: 'white', paddingTop: '4rem', paddingBottom: '2rem' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

                    {/* Brand & Description */}
                    <div>
                        <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem', color: 'var(--color-secondary)' }}>Royal Stay</h3>
                        <p style={{ opacity: 0.8, marginBottom: '1.5rem' }}>
                            Experience the ultimate luxury at our seaside resort. Where every moment is a memory waiting to happen.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <SocialIcon icon={<Facebook size={20} />} />
                            <SocialIcon icon={<Instagram size={20} />} />
                            <SocialIcon icon={<Twitter size={20} />} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <FooterLink to="/">Home</FooterLink>
                            <FooterLink to="/rooms">Rooms & Suites</FooterLink>
                            <FooterLink to="/amenities">Amenities</FooterLink>
                            <FooterLink to="/dining">Dining</FooterLink>
                            <FooterLink to="/contact">Contact Us</FooterLink>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Contact Us</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <ContactItem icon={<MapPin size={18} />} text="123 Ocean Drive, Paradise City, PC 12345" />
                            <ContactItem icon={<Phone size={18} />} text="+1 (555) 123-4567" />
                            <ContactItem icon={<Mail size={18} />} text="reservations@royalstay.com" />
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Newsletter</h4>
                        <p style={{ opacity: 0.8, marginBottom: '1rem' }}>Subscribe to receive special offers and updates.</p>
                        <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed"); }} style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="email"
                                placeholder="Your email"
                                required
                                style={{
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-sm)',
                                    border: 'none',
                                    width: '100%',
                                    fontFamily: 'var(--font-body)'
                                }}
                            />
                            <Button variant="secondary" size="sm" type="submit">Subscribe</Button>
                        </form>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', textAlign: 'center', opacity: 0.6, fontSize: '0.875rem' }}>
                    <p>&copy; {new Date().getFullYear()} Royal Stay Resort. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

const FooterLink = ({ to, children }) => (
    <li>
        <Link to={to} style={{ opacity: 0.8, transition: 'opacity 0.2s', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.opacity = 1} onMouseOut={(e) => e.target.style.opacity = 0.8}>
            {children}
        </Link>
    </li>
);

const SocialIcon = ({ icon }) => (
    <a href="#" style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        transition: 'background-color 0.2s'
    }}>
        {icon}
    </a>
);

const ContactItem = ({ icon, text }) => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', opacity: 0.8 }}>
        {icon}
        <span>{text}</span>
    </div>
);

export default Footer;
