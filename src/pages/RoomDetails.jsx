import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { rooms } from '../data/rooms';
import Button from '../components/Button';
import { Wifi, Wind, Coffee, Tv, Maximize, Users } from 'lucide-react';

const RoomDetails = () => {
    const { id } = useParams();
    const room = rooms.find(r => r.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!room) {
        return (
            <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
                <h2>Room not found</h2>
                <Button variant="primary" to="/rooms">Back to Rooms</Button>
            </div>
        );
    }

    return (
        <div className="room-details">
            {/* Hero Section */}
            <div style={{
                height: '60vh',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <img
                    src={room.image}
                    alt={room.name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-white"
                        style={{ fontSize: '3.5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
                    >
                        {room.name}
                    </motion.h1>
                </div>
            </div>

            <div className="container" style={{ padding: '4rem 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>

                    {/* Main Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 className="text-primary">Overview</h2>
                            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-secondary)' }}>
                                {room.price}<span style={{ fontSize: '1rem', color: 'var(--color-text-light)' }}>/night</span>
                            </span>
                        </div>

                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: '3rem' }}>
                            {room.description}
                        </p>

                        <h3 className="text-primary" style={{ marginBottom: '1.5rem' }}>Room Amenities</h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                            gap: '1.5rem',
                            marginBottom: '3rem'
                        }}>
                            <div style={amenityStyle}><Wifi size={20} /> Free Wifi</div>
                            <div style={amenityStyle}><Wind size={20} /> Air Conditioned</div>
                            <div style={amenityStyle}><Coffee size={20} /> Coffee Maker</div>
                            <div style={amenityStyle}><Tv size={20} /> Smart TV</div>
                            <div style={amenityStyle}><Maximize size={20} /> Spacious</div>
                            <div style={amenityStyle}><Users size={20} /> 2-4 Guests</div>
                        </div>

                        {room.features && (
                            <>
                                <h3 className="text-primary" style={{ marginBottom: '1.5rem' }}>Special Features</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {room.features.map((feature, index) => (
                                        <li key={index} style={{
                                            padding: '0.75rem 0',
                                            borderBottom: '1px solid #eee',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <span style={{ color: 'var(--color-secondary)' }}>•</span> {feature}
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </motion.div>

                    {/* Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div style={{
                            padding: '2rem',
                            backgroundColor: 'var(--color-bg-off-white)',
                            borderRadius: 'var(--radius-md)',
                            position: 'sticky',
                            top: '100px'
                        }}>
                            <h3 style={{ marginBottom: '1.5rem' }}>Reserve This Room</h3>
                            <p style={{ marginBottom: '2rem', color: 'var(--color-text-light)' }}>
                                Experience luxury like never before. Book your stay at Royal Stay today.
                            </p>
                            <Button variant="primary" to={`/book?room=${room.id}`} style={{ width: '100%', textAlign: 'center', marginBottom: '1rem' }}>
                                Book Now
                            </Button>
                          
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const amenityStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: 'var(--color-text)',
    fontSize: '0.95rem'
};

export default RoomDetails;
