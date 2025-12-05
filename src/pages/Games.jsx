import React, { useState } from 'react';
import { quizQuestions } from '../data/quiz';
import { CheckCircle, XCircle, RefreshCw, Trophy } from 'lucide-react';

const Games = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);

    const handleAnswerOptionClick = (index) => {
        if (selectedOption !== null) return; // Prevent multiple clicks

        const correct = index === quizQuestions[currentQuestion].correctAnswer;
        setSelectedOption(index);
        setIsCorrect(correct);

        if (correct) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        const nextQuestion = currentQuestion + 1;
        if (nextQuestion < quizQuestions.length) {
            setCurrentQuestion(nextQuestion);
            setSelectedOption(null);
            setIsCorrect(null);
        } else {
            setShowScore(true);
        }
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowScore(false);
        setSelectedOption(null);
        setIsCorrect(null);
    };

    return (
        <div className="container animate-fade-in" style={{ maxWidth: '800px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>AI Knowledge Quiz</h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Test your understanding of AI concepts, safety, and best practices.
                </p>
            </div>

            {showScore ? (
                <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                    <Trophy size={64} style={{ color: '#fbbf24', marginBottom: '1.5rem' }} />
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Quiz Completed!</h2>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                        You scored <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{score}</span> out of {quizQuestions.length}
                    </p>
                    <button onClick={resetQuiz} className="btn btn-primary">
                        <RefreshCw size={18} style={{ marginRight: '0.5rem' }} /> Play Again
                    </button>
                </div>
            ) : (
                <div className="card">
                    <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Question {currentQuestion + 1}/{quizQuestions.length}
                        </span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Score: {score}
                        </span>
                    </div>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', lineHeight: 1.4 }}>
                        {quizQuestions[currentQuestion].question}
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {quizQuestions[currentQuestion].options.map((option, index) => {
                            let backgroundColor = 'rgba(255,255,255,0.05)';
                            let borderColor = 'transparent';

                            if (selectedOption !== null) {
                                if (index === quizQuestions[currentQuestion].correctAnswer) {
                                    backgroundColor = 'rgba(16, 185, 129, 0.2)'; // Green
                                    borderColor = '#10b981';
                                } else if (index === selectedOption) {
                                    backgroundColor = 'rgba(239, 68, 68, 0.2)'; // Red
                                    borderColor = '#ef4444';
                                }
                            }

                            return (
                                <button
                                    key={index}
                                    onClick={() => handleAnswerOptionClick(index)}
                                    disabled={selectedOption !== null}
                                    style={{
                                        padding: '1.25rem',
                                        textAlign: 'left',
                                        borderRadius: 'var(--radius-md)',
                                        backgroundColor,
                                        border: `1px solid ${borderColor}`,
                                        color: 'var(--text-primary)',
                                        fontSize: '1.1rem',
                                        transition: 'all 0.2s',
                                        cursor: selectedOption !== null ? 'default' : 'pointer',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (selectedOption === null) {
                                            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (selectedOption === null) {
                                            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
                                        }
                                    }}
                                >
                                    {option}
                                    {selectedOption !== null && index === quizQuestions[currentQuestion].correctAnswer && (
                                        <CheckCircle size={20} color="#10b981" />
                                    )}
                                    {selectedOption !== null && index === selectedOption && index !== quizQuestions[currentQuestion].correctAnswer && (
                                        <XCircle size={20} color="#ef4444" />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {selectedOption !== null && (
                        <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary)' }} className="animate-fade-in">
                            <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>Explanation:</h4>
                            <p style={{ lineHeight: 1.6 }}>{quizQuestions[currentQuestion].explanation}</p>
                            <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                                <button onClick={handleNextQuestion} className="btn btn-primary">
                                    {currentQuestion === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Games;
