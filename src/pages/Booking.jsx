import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Users, Home, CreditCard, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

const Booking = () => {
    const [searchParams] = useSearchParams();
    const preselectedRoom = searchParams.get('room');
    const [step, setStep] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Booking Confirmed");
        setStep(2); // Move to confirmation simulation
    };

    return (
        <div className="booking-page">
            <div style={{
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                padding: '8rem 0 4rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <Reveal width="100%">
                        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Book Your Stay</h1>
                        <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                            Secure your luxury escape today.
                        </p>
                    </Reveal>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <Reveal width="100%">
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-xl)',
                            padding: '3rem',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>

                            {step === 1 ? (
                                <form onSubmit={handleSubmit}>
                                    <h2 style={{ marginBottom: '2rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>Reservation Details</h2>

                                    {/* Dates */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                        <FormGroup label="Check-In" icon={<Calendar size={18} />}>
                                            <input type="date" required style={inputStyle} />
                                        </FormGroup>
                                        <FormGroup label="Check-Out" icon={<Calendar size={18} />}>
                                            <input type="date" required style={inputStyle} />
                                        </FormGroup>
                                    </div>

                                    {/* Guests & Room */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                        <FormGroup label="Guests" icon={<Users size={18} />}>
                                            <select style={inputStyle}>
                                                <option>1 Adult</option>
                                                <option>2 Adults</option>
                                                <option>2 Adults, 1 Child</option>
                                                <option>2 Adults, 2 Children</option>
                                            </select>
                                        </FormGroup>
                                        <FormGroup label="Room Type" icon={<Home size={18} />}>
                                            <select style={inputStyle} defaultValue={preselectedRoom || '1'}>
                                                <option value="1">Ocean View Suite ($450)</option>
                                                <option value="2">Royal Penthouse ($1,200)</option>
                                                <option value="3">Garden Villa ($650)</option>
                                                <option value="4">Deluxe Double ($350)</option>
                                                <option value="5">Seaside Bungalow ($800)</option>
                                            </select>
                                        </FormGroup>
                                    </div>

                                    <h2 style={{ marginBottom: '2rem', marginTop: '3rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>Guest Information</h2>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                        <FormGroup label="First Name">
                                            <input type="text" placeholder="John" required style={inputStyle} />
                                        </FormGroup>
                                        <FormGroup label="Last Name">
                                            <input type="text" placeholder="Doe" required style={inputStyle} />
                                        </FormGroup>
                                    </div>

                                    <FormGroup label="Email Address" style={{ marginBottom: '1.5rem' }}>
                                        <input type="email" placeholder="john.doe@example.com" required style={inputStyle} />
                                    </FormGroup>

                                    <FormGroup label="Phone Number" style={{ marginBottom: '1.5rem' }}>
                                        <input type="tel" placeholder="+1 (555) 000-0000" required style={inputStyle} />
                                    </FormGroup>

                                    <FormGroup label="Special Requests" style={{ marginBottom: '2rem' }}>
                                        <textarea
                                            rows="3"
                                            placeholder="Dietary restrictions, late check-in, etc."
                                            style={{ ...inputStyle, resize: 'vertical' }}
                                        ></textarea>
                                    </FormGroup>

                                    <h2 style={{ marginBottom: '2rem', marginTop: '3rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>Payment Method</h2>

                                    <FormGroup label="Payment Option" icon={<CreditCard size={18} />} style={{ marginBottom: '1.5rem' }}>
                                        <select style={inputStyle}>
                                            <option>Credit Card</option>
                                            <option>Debit Card</option>
                                            <option>PayPal</option>
                                            <option>Pay at Hotel</option>
                                        </select>
                                    </FormGroup>

                                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                        <FormGroup label="Card Number">
                                            <input type="text" placeholder="1234 5678 9012 3456" style={inputStyle} />
                                        </FormGroup>
                                        <FormGroup label="CVV">
                                            <input type="text" placeholder="123" maxLength="3" style={inputStyle} />
                                        </FormGroup>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                        <FormGroup label="Expiry Date">
                                            <input type="text" placeholder="MM/YY" style={inputStyle} />
                                        </FormGroup>
                                        <FormGroup label="Cardholder Name">
                                            <input type="text" placeholder="John Doe" style={inputStyle} />
                                        </FormGroup>
                                    </div>

                                    <Button variant="primary" type="submit" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
                                        Confirm Booking
                                    </Button>
                                    <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: 'var(--color-text-light)' }}>
                                        Your payment information is secure and encrypted.
                                    </p>
                                </form>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                                    <div style={{
                                        color: 'var(--color-accent)',
                                        marginBottom: '1.5rem',
                                        display: 'inline-flex',
                                        padding: '1.5rem',
                                        borderRadius: '50%',
                                        backgroundColor: 'rgba(44, 165, 141, 0.1)'
                                    }}>
                                        <CheckCircle size={64} />
                                    </div>
                                    <h2 style={{ marginBottom: '1rem' }}>Booking Confirmed!</h2>
                                    <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light)', marginBottom: '2rem' }}>
                                        Thank you for choosing Royal Stay. A confirmation email has been sent to you.
                                    </p>
                                    <Button variant="outlineDark" to="/">Return Home</Button>
                                </div>
                            )}
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
};

const FormGroup = ({ label, icon, children, style }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', ...style }}>
        <label style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--color-text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {icon} {label}
        </label>
        {children}
    </div>
);

const inputStyle = {
    padding: '0.75rem',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid #ddd',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s',
};

export default Booking;
