import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

import { rooms as allRooms } from '../data/rooms';

const Rooms = () => {
    return (
        <div className="rooms-page">
            {/* Page Header */}
            <div style={{
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                padding: '8rem 0 4rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our Rooms</h1>
                    <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                        Choose from our collection of exquisite rooms, suites, and villas.
                    </p>
                </div>
            </div>

            {/* Room Grid */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
                        {allRooms.map((room) => (
                            <motion.div
                                key={room.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                style={{
                                    backgroundColor: 'white',
                                    borderRadius: 'var(--radius-md)',
                                    overflow: 'hidden',
                                    boxShadow: 'var(--shadow-md)',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}
                            >
                                <div style={{ height: '300px', overflow: 'hidden' }}>
                                    <img
                                        src={room.image}
                                        alt={room.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                                        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                                    />
                                </div>
                                <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
                                        <h3 style={{ fontSize: '1.75rem', marginBottom: 0 }}>{room.name}</h3>
                                        <span style={{ color: 'var(--color-secondary)', fontWeight: '700', fontSize: '1.5rem' }}>{room.price}</span>
                                    </div>
                                    <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem', flex: 1 }}>{room.description}</p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                                        {room.features.map((feature, idx) => (
                                            <span key={idx} style={{
                                                backgroundColor: 'var(--color-bg-off-white)',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: 'var(--radius-full)',
                                                fontSize: '0.875rem',
                                                color: 'var(--color-text-light)'
                                            }}>
                                                {feature}
                                            </span>
                                        ))}
                                    </div>

                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <Button variant="outlineDark" to={`/rooms/${room.id}`} style={{ flex: 1, textAlign: 'center' }}>View Details</Button>
                                        <Button variant="primary" to={`/book?room=${room.id}`} style={{ flex: 1, textAlign: 'center' }}>Book Now</Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Rooms;
