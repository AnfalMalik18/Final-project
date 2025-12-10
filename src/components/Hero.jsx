import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import resortPool from '../assets/resort-pool-new.jpg';

const Hero = () => {
    return (
        <section className="hero" style={{
            position: 'relative',
            height: '100vh',
            width: '100%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
        }}>
            {/* Background Image with Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1
            }}>
                <img
                    src={resortPool}
                    alt="Luxury Resort Pool"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(10, 35, 66, 0.4)' // Navy overlay
                }}></div>
            </div>

            {/* Content */}
            <div className="container text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <h2 style={{
                        fontSize: '1.5rem',
                        fontWeight: '400',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        marginBottom: '1rem',
                        color: 'var(--color-secondary-light)'
                    }}>
                        Welcome to Paradise
                    </h2>
                    <h1 style={{
                        fontSize: 'clamp(3rem, 8vw, 6rem)',
                        marginBottom: '2rem',
                        textShadow: '0 4px 10px rgba(0,0,0,0.3)',
                        color: 'white'
                    }}>
                        Royal Stay Resort
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        maxWidth: '600px',
                        margin: '0 auto 3rem',
                        opacity: 0.9
                    }}>
                        Experience the pinnacle of luxury where the ocean meets the sky. Your perfect seaside escape awaits.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Button variant="primary" size="lg" to="/book">Book Your Stay</Button>
                        <Button variant="outline" size="lg" to="/rooms">View Rooms</Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                style={{ position: 'absolute', bottom: '2rem', left: '50%', translateX: '-50%' }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div style={{
                    width: '30px',
                    height: '50px',
                    border: '2px solid rgba(255,255,255,0.5)',
                    borderRadius: '15px',
                    display: 'flex',
                    justifyContent: 'center',
                    paddingTop: '10px'
                }}>
                    <div style={{ width: '4px', height: '8px', backgroundColor: 'white', borderRadius: '2px' }}></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
