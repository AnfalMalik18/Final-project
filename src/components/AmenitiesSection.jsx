import React from 'react';
import { Wifi, Coffee, Utensils, Waves, Car, Dumbbell } from 'lucide-react';

const amenities = [
    { icon: <Waves size={40} />, title: 'Infinity Pool', desc: 'Overlooking the ocean' },
    { icon: <Utensils size={40} />, title: 'Fine Dining', desc: 'World-class cuisine' },
    { icon: <Dumbbell size={40} />, title: 'Fitness Center', desc: 'State-of-the-art equipment' },
    { icon: <Coffee size={40} />, title: 'Luxury Spa', desc: 'Relax and rejuvenate' },
    { icon: <Wifi size={40} />, title: 'High-Speed Wifi', desc: 'Stay connected' },
    { icon: <Car size={40} />, title: 'Valet Parking', desc: 'Complimentary service' },
];

const AmenitiesSection = () => {
    return (
        <section className="section bg-primary text-inverted" style={{ color: 'white' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '4rem' }}>
                    <h2 style={{ color: 'white' }}>World-Class Amenities</h2>
                    <p style={{ color: 'var(--color-secondary)', fontSize: '1.25rem' }}>Everything you need for a perfect stay</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '3rem',
                    textAlign: 'center'
                }}>
                    {amenities.map((item, index) => (
                        <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                            <div style={{
                                color: 'var(--color-secondary)',
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                padding: '1.5rem',
                                borderRadius: '50%',
                                marginBottom: '0.5rem'
                            }}>
                                {item.icon}
                            </div>
                            <h4 style={{ fontSize: '1.25rem', color: 'white' }}>{item.title}</h4>
                            <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AmenitiesSection;
