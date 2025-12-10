import React from 'react';
import { Waves, Coffee, Utensils, Dumbbell, Wifi, Car, Sun, Music } from 'lucide-react';

export const amenities = [
    {
        id: 'infinity-pool',
        icon: <Waves size={50} />,
        title: 'Infinity Pool',
        desc: 'Our infinity pool merges seamlessly with the ocean horizon. Enjoy poolside service and private cabanas.',
        details: 'Experience the ultimate in relaxation at our signature infinity pool. Perched on the edge of the cliff, it offers uninterrupted views of the azure ocean. The pool features temperature control, a swim-up bar, and private cabanas equipped with daybeds and personalized service.',
        image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'gourmet-dining',
        icon: <Utensils size={50} />,
        title: 'Gourmet Dining',
        desc: 'Experience culinary excellence at our three signature restaurants, featuring local seafood and international cuisine.',
        details: 'Embark on a gastronomic journey with our world-class chefs. From fresh, locally-sourced seafood at "The Catch" to authentic Italian flavors at "Bella Vista", our dining venues offer something for every palate. Don\'t miss our weekly chef\'s table experience.',
        image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop'
    },
    {
        id: 'luxury-spa',
        icon: <Coffee size={50} />,
        title: 'Luxury Spa',
        desc: 'Rejuvenate your body and mind with our extensive menu of massages, facials, and body treatments.',
        details: 'Step into a sanctuary of calm at our award-winning spa. We offer a holistic approach to wellness, combining ancient healing traditions with modern techniques. Facilities include a steam room, sauna, hydrotherapy pool, and a relaxation lounge overlooking the gardens.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'fitness-center',
        icon: <Dumbbell size={50} />,
        title: 'Fitness Center',
        desc: 'Stay active in our fully equipped gym with ocean views, personal trainers, and yoga classes.',
        details: 'Maintain your fitness routine in our state-of-the-art gym, equipped with the latest cardio and strength-training machines. We also offer daily group classes including sunrise yoga, pilates, and aqua aerobics, as well as private personal training sessions.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'high-speed-wifi',
        icon: <Wifi size={50} />,
        title: 'High-Speed Wi-Fi',
        desc: 'Complimentary high-speed internet access throughout the resort, so you can stay connected.',
        details: 'Stay connected with the world even while you escape it. We provide complimentary high-speed Wi-Fi access in all rooms, suites, and public areas, ensuring you can share your vacation moments or attend to business needs seamlessly.',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'valet-parking',
        icon: <Car size={50} />,
        title: 'Valet Parking',
        desc: 'Hassle-free parking with our 24-hour valet service for all guests.',
        details: 'Arrive in style and let us handle the rest. Our professional valet team is available 24/7 to park and retrieve your vehicle. Secure, covered parking is provided for all resort guests free of charge.',
        image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'private-beach',
        icon: <Sun size={50} />,
        title: 'Private Beach',
        desc: 'Exclusive access to our pristine white sand beach with loungers and umbrellas.',
        details: 'Our secluded stretch of white sand beach is reserved exclusively for resort guests. Enjoy complimentary use of sun loungers, umbrellas, and towels. Beach attendants are on hand to serve refreshing drinks and snacks directly to your chair.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop'
    },
    {
        id: 'evening-entertainment',
        icon: <Music size={50} />,
        title: 'Evening Entertainment',
        desc: 'Enjoy live music and cultural performances every evening at the Sunset Bar.',
        details: 'As the sun sets, the resort comes alive with entertainment. Enjoy live jazz, acoustic performances, and traditional cultural shows at our Sunset Bar. It\'s the perfect way to end a day in paradise.',
        image: 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1974&auto=format&fit=crop'
    },
];
