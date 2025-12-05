import React, { useState } from 'react';
import { qaData } from '../data/qa';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const QA = () => {
    const [openId, setOpenId] = useState(null);

    const toggleAccordion = (id) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="container animate-fade-in" style={{ maxWidth: '800px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Frequently Asked Questions</h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Common concerns and questions about Artificial Intelligence in the workplace.
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {qaData.map((item) => (
                    <div
                        key={item.id}
                        className="card"
                        style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}
                        onClick={() => toggleAccordion(item.id)}
                    >
                        <div style={{
                            padding: '1.5rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            backgroundColor: openId === item.id ? 'rgba(255,255,255,0.02)' : 'transparent'
                        }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <HelpCircle size={20} color="var(--primary)" />
                                {item.question}
                            </h3>
                            {openId === item.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </div>

                        {openId === item.id && (
                            <div style={{
                                padding: '0 1.5rem 1.5rem 1.5rem',
                                color: 'var(--text-secondary)',
                                lineHeight: 1.6,
                                borderTop: '1px solid rgba(255,255,255,0.05)',
                                marginTop: '-1px' // Overlap border
                            }} className="animate-fade-in">
                                <div style={{ paddingTop: '1rem' }}>
                                    {item.answer}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QA;
