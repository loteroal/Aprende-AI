import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, BookOpen, Gamepad2, HelpCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navItems = [
        { path: '/', label: 'Inicio', icon: Brain },
        { path: '/aprende', label: 'Aprende', icon: BookOpen },
        { path: '/juega', label: 'Juega', icon: Gamepad2 },
        { path: '/preguntas', label: 'Preguntas', icon: HelpCircle },
    ];

    return (
        <nav style={{
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                    <Brain className="text-gradient" size={32} />
                    <span className="text-gradient">AI Pro</span>
                </Link>

                {/* Desktop Menu */}
                <div style={{ display: 'flex', gap: '2rem' }} className="desktop-menu">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                color: isActive(item.path) ? 'var(--text-accent)' : 'var(--text-secondary)',
                                fontWeight: isActive(item.path) ? 600 : 400,
                                transition: 'color 0.2s'
                            }}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ color: 'white', display: 'none' }} // Hidden by default, shown in media query
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '80px',
                    left: 0,
                    right: 0,
                    backgroundColor: 'var(--bg-secondary)',
                    padding: '1rem',
                    borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                padding: '1rem',
                                color: isActive(item.path) ? 'var(--text-accent)' : 'var(--text-secondary)',
                                borderBottom: '1px solid rgba(255,255,255,0.05)'
                            }}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
            <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
