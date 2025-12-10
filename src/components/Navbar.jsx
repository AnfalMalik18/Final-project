import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navbarStyles = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: isScrolled || !isHome ? 'var(--color-primary)' : 'transparent',
        color: 'var(--color-text-inverted)',
        transition: 'background-color var(--transition-normal), padding var(--transition-normal)',
        padding: isScrolled ? '1rem 0' : '1.5rem 0',
        boxShadow: isScrolled ? 'var(--shadow-md)' : 'none',
    };

    const linkStyles = {
        color: 'inherit',
        fontWeight: '500',
        fontSize: '1rem',
        position: 'relative',
    };

    return (
        <nav style={navbarStyles}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.75rem', fontFamily: 'var(--font-heading)', fontWeight: '700', letterSpacing: '1px' }}>
                    ROYAL STAY
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/rooms">Rooms</NavLink>
                    <NavLink to="/amenities">Amenities</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                    <Button variant="secondary" size="sm" to="/book">Book Now</Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    style={{ color: 'inherit' }}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                            backgroundColor: 'var(--color-primary)',
                            overflow: 'hidden',
                            borderTop: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <div className="container" style={{ display: 'flex', flexDirection: 'column', padding: '2rem 0', gap: '1.5rem' }}>
                            <MobileNavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</MobileNavLink>
                            <MobileNavLink to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</MobileNavLink>
                            <MobileNavLink to="/rooms" onClick={() => setIsMobileMenuOpen(false)}>Rooms</MobileNavLink>
                            <MobileNavLink to="/amenities" onClick={() => setIsMobileMenuOpen(false)}>Amenities</MobileNavLink>
                            <MobileNavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</MobileNavLink>
                            <Button variant="secondary" to="/book" onClick={() => setIsMobileMenuOpen(false)}>Book Now</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* CSS for responsive hiding - simpler than media queries in JS for this setup */}
            <style>{`
        .desktop-menu { display: flex; }
        .mobile-toggle { display: none; }
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
        </nav>
    );
};

const NavLink = ({ to, children }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            style={{
                color: isActive ? 'var(--color-secondary)' : 'inherit',
                fontWeight: isActive ? '700' : '500',
                transition: 'color 0.2s',
                borderBottom: isActive ? '2px solid var(--color-secondary)' : 'none',
                paddingBottom: '4px'
            }}
            className="nav-link"
        >
            {children}
        </Link>
    );
};

const MobileNavLink = ({ to, onClick, children }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            onClick={onClick}
            style={{
                fontSize: '1.25rem',
                textAlign: 'center',
                fontFamily: 'var(--font-heading)',
                color: isActive ? 'var(--color-secondary)' : 'inherit',
                fontWeight: isActive ? '700' : '400'
            }}
        >
            {children}
        </Link>
    );
};

export default Navbar;
