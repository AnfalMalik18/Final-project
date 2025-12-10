import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

const Contact = () => {
    const [formData, setFormData] = React.useState({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = React.useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (response.ok) {
                setStatus('Message sent successfully!');
                setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' });
            } else {
                setStatus('Failed to send message.');
            }
        } catch (error) {
            console.error('Error:', error);
            setStatus('Error sending message.');
        }
    };

    return (
        <div className="contact-page">
            <div style={{
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                padding: '8rem 0 4rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <Reveal width="100%">
                        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Contact Us</h1>
                        <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
                            We're here to help you plan your perfect stay.
                        </p>
                    </Reveal>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                        {/* Contact Info */}
                        <Reveal width="100%">
                            <div>
                                <h2 style={{ marginBottom: '2rem' }}>Get in Touch</h2>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                    <ContactItem
                                        icon={<MapPin size={24} />}
                                        title="Address"
                                        content="123 Ocean Drive, Paradise City, PC 12345"
                                    />
                                    <ContactItem
                                        icon={<Phone size={24} />}
                                        title="Phone"
                                        content="+1 (555) 123-4567"
                                    />
                                    <ContactItem
                                        icon={<Mail size={24} />}
                                        title="Email"
                                        content="reservations@royalstay.com"
                                    />
                                    <ContactItem
                                        icon={<Clock size={24} />}
                                        title="Reception Hours"
                                        content="24 Hours / 7 Days a Week"
                                    />
                                </div>
                            </div>
                        </Reveal>

                        {/* Contact Form */}
                        <Reveal width="100%">
                            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)' }}>
                                <h3 style={{ marginBottom: '1.5rem' }}>Send us a Message</h3>
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <Input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" required />
                                        <Input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" required />
                                    </div>
                                    <Input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email Address" required />
                                    <Input name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" required />
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Your Message"
                                        required
                                        rows="5"
                                        style={{
                                            padding: '1rem',
                                            borderRadius: 'var(--radius-sm)',
                                            border: '1px solid #ddd',
                                            fontFamily: 'var(--font-body)',
                                            resize: 'vertical'
                                        }}
                                    ></textarea>
                                    <Button variant="primary" type="submit">Send Message</Button>
                                    {status && <p style={{ marginTop: '1rem', color: status.includes('success') ? 'green' : 'red' }}>{status}</p>}
                                </form>
                            </div>
                        </Reveal>

                    </div>
                </div>
            </section>
        </div>
    );

};

const ContactItem = ({ icon, title, content }) => (
    <div style={{ display: 'flex', gap: '1rem' }}>
        <div style={{ color: 'var(--color-primary)' }}>{icon}</div>
        <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{title}</h4>
            <p style={{ color: 'var(--color-text-light)' }}>{content}</p>
        </div>
    </div>
);

const Input = (props) => (
    <input
        {...props}
        style={{
            padding: '1rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid #ddd',
            fontFamily: 'var(--font-body)',
            width: '100%'
        }}
    />
);

export default Contact;
