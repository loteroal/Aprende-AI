import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Gamepad2, HelpCircle } from 'lucide-react';

const Home = () => {
    return (
        <div className="container animate-fade-in">
            {/* Hero Section */}
            <section style={{
                textAlign: 'center',
                padding: '4rem 0',
                maxWidth: '800px',
                margin: '0 auto'
            }}>
                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    marginBottom: '1.5rem',
                    lineHeight: 1.2
                }}>
                    Master Artificial Intelligence <br />
                    <span className="text-gradient">Without the Jargon</span>
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '2.5rem',
                    lineHeight: 1.6
                }}>
                    A professional guide designed for adults who want to understand, use, and leverage AI in their careers. No coding required.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/aprende" className="btn btn-primary">
                        Start Learning <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                    </Link>
                    <Link to="/juega" className="btn" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                        Test Your Knowledge
                    </Link>
                </div>
            </section>

            {/* Features Grid */}
            <section className="grid-auto-fit" style={{ marginTop: '2rem' }}>
                <Link to="/aprende" className="card">
                    <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '12px',
                        background: 'rgba(59, 130, 246, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem',
                        color: 'var(--primary)'
                    }}>
                        <BookOpen size={24} />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Glossary</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Demystify complex terms like "LLM", "Hallucination", and "Prompt Engineering" with clear, business-focused definitions.
                    </p>
                </Link>

                <Link to="/juega" className="card">
                    <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '12px',
                        background: 'rgba(139, 92, 246, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem',
                        color: '#8b5cf6'
                    }}>
                        <Gamepad2 size={24} />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Interactive Quiz</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Test your understanding of AI concepts and safety best practices in a risk-free environment.
                    </p>
                </Link>

                <Link to="/preguntas" className="card">
                    <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '12px',
                        background: 'rgba(16, 185, 129, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem',
                        color: '#10b981'
                    }}>
                        <HelpCircle size={24} />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Q&A</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Answers to the most common questions professionals have about AI adoption, privacy, and the future of work.
                    </p>
                </Link>
            </section>
        </div>
    );
};

export default Home;
