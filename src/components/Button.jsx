import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    to,
    onClick,
    className = '',
    ...props
}) => {
    const baseStyles = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-body)',
        fontWeight: '600',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        transition: 'all var(--transition-normal)',
        textDecoration: 'none',
        border: '1px solid transparent',
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--color-primary)',
            color: 'var(--color-text-inverted)',
            borderColor: 'var(--color-primary)',
        },
        secondary: {
            backgroundColor: 'var(--color-secondary)',
            color: 'var(--color-primary)',
            borderColor: 'var(--color-secondary)',
        },
        outline: {
            backgroundColor: 'transparent',
            color: 'var(--color-text-inverted)',
            borderColor: 'var(--color-text-inverted)',
        },
        outlineDark: {
            backgroundColor: 'transparent',
            color: 'var(--color-primary)',
            borderColor: 'var(--color-primary)',
        },
    };

    const sizes = {
        sm: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
        md: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
        lg: { padding: '1rem 2rem', fontSize: '1.125rem' },
    };

    const style = {
        ...baseStyles,
        ...variants[variant],
        ...sizes[size],
    };

    const Component = to ? Link : motion.button;
    const motionProps = to ? {} : { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } };

    return (
        <Component
            to={to}
            onClick={onClick}
            style={style}
            className={className}
            {...motionProps}
            {...props}
        >
            {children}
        </Component>
    );
};

export default Button;
