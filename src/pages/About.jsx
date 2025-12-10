import React from 'react';
import { Award, Heart, Shield, Star } from 'lucide-react';
import Reveal from '../components/Reveal';

const About = () => {
    return (
        <div className="about-page">
            {/* Header */}
            <div style={{
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                padding: '8rem 0 4rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <Reveal width="100%">
                        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>About Us</h1>
                        <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                            A legacy of luxury, hospitality, and unforgettable moments.
                        </p>
                    </Reveal>
                </div>
            </div>

            {/* Main Content */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                        <Reveal width="100%">
                            <img
                                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop"
                                alt="Hotel Lobby"
                                style={{ borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-xl)', width: '100%' }}
                            />
                        </Reveal>
                        <Reveal width="100%">
                            <div>
                                <h2 className="text-primary" style={{ marginBottom: '1.5rem' }}>A Tradition of Excellence</h2>
                                <p style={{ marginBottom: '1rem', color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                                    Founded in 1985, Royal Stay began with a simple vision: to create a sanctuary where guests could escape the ordinary and immerse themselves in the extraordinary beauty of the coast.
                                </p>
                                <p style={{ marginBottom: '1rem', color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                                    Over the decades, we have evolved into a world-class destination, hosting dignitaries, celebrities, and travelers from around the globe. Yet, our core mission remains unchanged – to provide warm, personalized service that makes every guest feel like royalty.
                                </p>
                                <p style={{ color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                                    We invite you to be part of our story and create your own cherished memories at Royal Stay.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section bg-light" style={{ backgroundColor: 'var(--color-bg-off-white)' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '4rem' }}>
                        <Reveal width="100%">
                            <h2 className="text-primary">Our Core Values</h2>
                            <p className="text-secondary" style={{ fontSize: '1.25rem' }}>What sets us apart</p>
                        </Reveal>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        <ValueCard icon={<Heart size={32} />} title="Passion" desc="We love what we do and it shows in every detail of your stay." />
                        <ValueCard icon={<Award size={32} />} title="Excellence" desc="We strive for perfection in service, dining, and amenities." />
                        <ValueCard icon={<Shield size={32} />} title="Integrity" desc="We are committed to honest, transparent, and ethical hospitality." />
                        <ValueCard icon={<Star size={32} />} title="Innovation" desc="We constantly evolve to exceed the expectations of modern travelers." />
                    </div>
                </div>
            </section>

            {/* Guest Reviews */}
            <section className="section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '4rem' }}>
                        <Reveal width="100%">
                            <h2 className="text-primary">Guest Reviews</h2>
                            <p className="text-secondary" style={{ fontSize: '1.25rem' }}>What our guests are saying</p>
                        </Reveal>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <ReviewCard
                            name="Sarah Johnson"
                            location="New York, USA"
                            rating={5}
                            text="Absolutely stunning! The view from the Ocean View Suite was breathtaking. The staff went above and beyond to make our anniversary special."
                        />
                        <ReviewCard
                            name="Michael Chen"
                            location="London, UK"
                            rating={5}
                            text="A true 5-star experience. The dining was exquisite, and the spa treatments were the best I've ever had. Highly recommended!"
                        />
                        <ReviewCard
                            name="Emily Davis"
                            location="Sydney, Australia"
                            rating={4}
                            text="Beautiful property and excellent service. The pool area is fantastic. We loved every minute of our stay and will definitely be back."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const ValueCard = ({ icon, title, desc }) => (
    <Reveal width="100%">
        <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-md)',
            textAlign: 'center',
            height: '100%'
        }}>
            <div style={{
                color: 'var(--color-secondary)',
                marginBottom: '1rem',
                display: 'inline-flex',
                padding: '1rem',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-light)'
            }}>
                {icon}
            </div>
            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem' }}>{title}</h3>
            <p style={{ color: 'var(--color-text-light)' }}>{desc}</p>
        </div>
    </Reveal>
);

const ReviewCard = ({ name, location, rating, text }) => (
    <Reveal width="100%">
        <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-md)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem', color: '#fbbf24' }}>
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < rating ? "currentColor" : "none"} stroke="currentColor" />
                ))}
            </div>
            <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem', flex: 1, fontStyle: 'italic' }}>
                "{text}"
            </p>
            <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{name}</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>{location}</p>
            </div>
        </div>
    </Reveal>
);

export default About;
