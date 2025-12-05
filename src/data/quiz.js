export const quizQuestions = [
    {
        id: 1,
        question: "What is the best way to ensure an AI gives you a high-quality answer?",
        options: [
            "Ask a vague question and hope for the best",
            "Provide specific context, instructions, and examples in your prompt",
            "Repeat the same question multiple times",
            "Use complex technical jargon"
        ],
        correctAnswer: 1,
        explanation: "Context and specificity are key. The more guidance you give the AI about what you want, the better the result."
    },
    {
        id: 2,
        question: "True or False: You should always trust the facts provided by a Generative AI model without checking.",
        options: [
            "True, they are smarter than humans",
            "False, they can 'hallucinate' or make things up"
        ],
        correctAnswer: 1,
        explanation: "AI models can sound confident even when they are wrong. Always verify important facts, especially for professional work."
    },
    {
        id: 3,
        question: "Which of the following is NOT a good use case for public Generative AI tools like ChatGPT?",
        options: [
            "Brainstorming marketing ideas",
            "Drafting a generic email",
            "Analyzing confidential client financial data",
            "Summarizing a public news article"
        ],
        correctAnswer: 2,
        explanation: "Never put confidential, proprietary, or personal data into public AI tools, as it could be used to train the model."
    },
    {
        id: 4,
        question: "What does 'GPT' stand for?",
        options: [
            "General Processing Technology",
            "Generative Pre-trained Transformer",
            "Global Public Text",
            "Google Powered Tool"
        ],
        correctAnswer: 1,
        explanation: "GPT stands for Generative Pre-trained Transformer, describing its architecture and training method."
    },
    {
        id: 5,
        question: "If an AI model is 'biased', what does that mean?",
        options: [
            "It prefers one operating system over another",
            "It runs slower on weekends",
            "It produces skewed results based on prejudices in its training data",
            "It only answers questions about sports"
        ],
        correctAnswer: 2,
        explanation: "Bias in AI reflects the biases present in the data it was trained on, which can lead to unfair or stereotyped outputs."
    }
];
