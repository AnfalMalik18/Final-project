import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

import { rooms } from '../data/rooms';

const featuredRooms = rooms.slice(0, 3);

const FeaturedRooms = () => {
    return (
        <section className="section bg-light">
            <div className="container">
                <div className="text-center" style={{ marginBottom: '4rem' }}>
                    <h2 className="text-primary">Accommodations</h2>
                    <p className="text-secondary" style={{ fontSize: '1.25rem' }}>Stay in Style</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {featuredRooms.map((room) => (
                        <motion.div
                            key={room.id}
                            whileHover={{ y: -10 }}
                            style={{
                                backgroundColor: 'white',
                                borderRadius: 'var(--radius-md)',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-md)'
                            }}
                        >
                            <div style={{ height: '250px', overflow: 'hidden' }}>
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.5s ease'
                                    }}
                                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                                />
                            </div>
                            <div style={{ padding: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: 0 }}>{room.name}</h3>
                                    <span style={{ color: 'var(--color-secondary)', fontWeight: '700', fontSize: '1.25rem' }}>{room.price}<span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>/night</span></span>
                                </div>
                                <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>{room.description}</p>
                                <Button variant="outlineDark" to={`/rooms/${room.id}`} style={{ width: '100%' }}>View Details</Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedRooms;
