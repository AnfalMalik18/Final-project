import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { amenities } from '../data/amenities.jsx';
import { ArrowRight } from 'lucide-react';

const Amenities = () => {
    return (
        <div className="amenities-page">
            {/* Header Section */}
            <div style={{
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                padding: '10rem 0 4rem', // Increased top padding to ensure visibility
                textAlign: 'center',
                marginBottom: '2rem'
            }}>
                <div className="container">
                    <Reveal width="100%">
                        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Amenities</h1>
                        <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                            Indulge in a world of comfort and leisure.
                        </p>
                    </Reveal>
                </div>
            </div>

            {/* Amenities Grid */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                        {amenities.map((item) => (
                            <Reveal key={item.id} width="100%">
                                <Link to={`/amenities/${item.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                                    <div style={{
                                        display: 'flex',
                                        gap: '1.5rem',
                                        alignItems: 'flex-start',
                                        padding: '1.5rem',
                                        borderRadius: 'var(--radius-md)',
                                        transition: 'background-color 0.3s ease, transform 0.3s ease',
                                        cursor: 'pointer'
                                    }}
                                        className="amenity-card"
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = 'var(--color-bg-off-white)';
                                            e.currentTarget.style.transform = 'translateY(-5px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = 'transparent';
                                            e.currentTarget.style.transform = 'translateY(0)';
                                        }}
                                    >
                                        <div style={{
                                            color: 'var(--color-secondary)',
                                            backgroundColor: 'var(--color-primary)',
                                            padding: '1rem',
                                            borderRadius: 'var(--radius-md)',
                                            flexShrink: 0
                                        }}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                {item.title}
                                                <ArrowRight size={16} style={{ opacity: 0.5 }} />
                                            </h3>
                                            <p style={{ color: 'var(--color-text-light)' }}>{item.desc}</p>
                                        </div>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Amenities;
