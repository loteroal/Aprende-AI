import React, { useState } from 'react';
import { Search } from 'lucide-react';
import TermCard from '../components/TermCard';
import { terms } from '../data/terms';

const Glossary = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTerms = terms.filter(item =>
        item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.definition.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container animate-fade-in">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>AI Glossary</h1>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Essential terminology for the modern professional. Understand the language of AI.
                </p>
            </div>

            <div style={{
                maxWidth: '600px',
                margin: '0 auto 3rem',
                position: 'relative'
            }}>
                <Search size={20} style={{
                    position: 'absolute',
                    left: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-secondary)'
                }} />
                <input
                    type="text"
                    placeholder="Search for a term..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '1rem 1rem 1rem 3rem',
                        borderRadius: 'var(--radius-full)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'white',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
            </div>

            <div className="grid-auto-fit">
                {filteredTerms.map(item => (
                    <TermCard
                        key={item.id}
                        term={item.term}
                        definition={item.definition}
                        category={item.category}
                    />
                ))}
            </div>

            {filteredTerms.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
                    No terms found matching "{searchTerm}"
                </div>
            )}
        </div>
    );
};

export default Glossary;
