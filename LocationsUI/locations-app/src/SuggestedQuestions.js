import { useState } from "react";

const questions = [
    "Where can I find a luxury restaurant?",
    "Suggest a cozy coffee place.",
    "What nature spots are nearby?",
    "Any lively places for dinner?",
    "Best cultural attractions?"
];

export default function SuggestedQuestions() {
    const [activeIndex, setActiveIndex] = useState(null);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(false);

    const handleClick = async (question, index) => {
        setActiveIndex(index);
        setLoading(true);

        try {
            const response = await fetch("http://localhost:8080/api/ask", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ question })
            });

            const data = await response.json();

            setAnswers(prev => ({
                ...prev,
                [index]: data.answer
            }));
        } catch (error) {
            console.error("Error:", error);
            setAnswers(prev => ({
                ...prev,
                [index]: "Error fetching answer."
            }));
        }

        setLoading(false);
    };

    return (
        <div style={{ width: "350px", padding: "20px" }}>
            <h3>Ask AI</h3>

            {questions.map((q, index) => (
                <div key={index} style={{ marginBottom: "15px" }}>
                    <button
                        style={{ width: "100%", padding: "10px", cursor: "pointer" }}
                        onClick={() => handleClick(q, index)}
                    >
                        {q}
                    </button>

                    {activeIndex === index && (
                        <div style={{ padding: "10px", background: "#f0f0f0" }}>
                            {loading
                                ? "Generating answer..."
                                : answers[index]}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
