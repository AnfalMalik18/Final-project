import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { amenities } from '../data/amenities.jsx';
import Button from '../components/Button';
import { ArrowLeft } from 'lucide-react';

const AmenityDetails = () => {
    const { id } = useParams();
    const amenity = amenities.find(a => a.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!amenity) {
        return (
            <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
                <h2>Amenity not found</h2>
                <Button variant="primary" to="/amenities">Back to Amenities</Button>
            </div>
        );
    }

    return (
        <div className="amenity-details">
            {/* Hero Section */}
            <div style={{
                height: '60vh',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <img
                    src={amenity.image}
                    alt={amenity.title}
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
                        {amenity.title}
                    </motion.h1>
                </div>
            </div>

            <div className="container" style={{ padding: '4rem 0' }}>
                <Link to="/amenities" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--color-text-light)' }}>
                    <ArrowLeft size={20} /> Back to Amenities
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            marginBottom: '2rem',
                            color: 'var(--color-secondary)'
                        }}>
                            {/* Clone the icon with a larger size if possible, or just render it wrapped */}
                            <div style={{ transform: 'scale(1.5)' }}>
                                {amenity.icon}
                            </div>
                        </div>

                        <h2 className="text-primary text-center" style={{ marginBottom: '2rem' }}>Experience {amenity.title}</h2>

                        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: '3rem' }}>
                            {amenity.details}
                        </p>

                        <div style={{ textAlign: 'center' }}>
                            <Button variant="primary" to="/book">Book Your Stay Now</Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AmenityDetails;
