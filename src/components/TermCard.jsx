import React from 'react';

const TermCard = ({ term, definition, category }) => {
    return (
        <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{
                display: 'inline-block',
                padding: '0.25rem 0.75rem',
                borderRadius: '999px',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                color: 'var(--primary)',
                fontSize: '0.75rem',
                fontWeight: '600',
                marginBottom: '1rem',
                alignSelf: 'flex-start'
            }}>
                {category}
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: '700' }}>{term}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>{definition}</p>
        </div>
    );
};

export default TermCard;
