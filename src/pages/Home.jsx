import React from 'react';
import Hero from '../components/Hero';
import FeaturedRooms from '../components/FeaturedRooms';
import AmenitiesSection from '../components/AmenitiesSection';
import Reveal from '../components/Reveal';
import resortPool from '../assets/resort-pool-new.jpg';

const Home = () => {
    return (
        <div className="home">
            <Hero />

            <section className="section text-center" style={{
                position: 'relative',
                overflow: 'hidden',
                padding: '6rem 0'
            }}>
                {/* Background Image */}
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
                        alt="Luxury Resort"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(255, 255, 255, 0.92)'
                    }}></div>
                </div>

                <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                    <Reveal width="100%">
                        <h2 className="text-primary">A Sanctuary by the Sea</h2>
                        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--color-text-light)' }}>
                            Nestled along the pristine coastline, Royal Stay offers an unparalleled blend of modern luxury and timeless elegance.
                            Whether you seek a romantic getaway, a family adventure, or a peaceful retreat, our resort is designed to exceed your every expectation.
                        </p>
                    </Reveal>
                </div>
            </section>

            <FeaturedRooms />
            <AmenitiesSection />
        </div>
    );
};

export default Home;
