import React, { useEffect, useState } from 'react';
import { Button } from 'flowbite-react';

const CatFacts = () => {
    const [catFact, setCatFact] = useState(null);
    const [facts, setFacts] = useState([]);
    const [formData, setFormData] = useState({ fact: '', length: '' });

    useEffect(() => {
        fetch('https://catfact.ninja/fact')
            .then(res => res.json())
            .then(data => {
                setCatFact(data);
                setFormData({ fact: data.fact, length: data.length });
            });
    }, []);

// Load from localStorage
    useEffect(() => {
    const storedFacts = localStorage.getItem('catFacts');
    if (storedFacts) {
        try {
        setFacts(JSON.parse(storedFacts));
        } catch (e) {
        console.error("Error parsing localStorage data:", e);
        }
    }
}, []);

// Save to localStorage
    useEffect(() => {
        if (facts.length > 0) {
            localStorage.setItem('catFacts', JSON.stringify(facts));
            console.log("Saved facts:", facts);
        }
    }, [facts]);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

// Form submit
    const handleSubmit = e => {
        e.preventDefault();
        if (!formData.fact.trim()) return;

        const updatedFacts = [...facts, formData];
        setFacts(updatedFacts);
        localStorage.setItem('catFacts', JSON.stringify(updatedFacts));
        setFormData({ fact: '', length: '' });
    };

    const handleClear = () => {
        localStorage.removeItem('catFacts');
        setFacts([]);
    };

    return (
        <div className="container py-5">
            <div className="text-center mb-4">
                <h1 className="fw-bold text-primary">Random Cat Fact App</h1>
                <p className="text-muted">Learn something new about cats — and add your own!</p>
            </div>

            {catFact ? (
                <div className="card shadow-lg border-0 mb-4">
                    <div className="card-body">
                        <h5 className="card-title text-success">Fetched Cat Fact</h5>
                        <p className="card-text fs-5">{catFact.fact}</p>
                        <p className="text-secondary"><strong>Length:</strong> {catFact.length}</p>
                    </div>
                </div>
            ) : (
                <div className="alert alert-info text-center">Loading fact...</div>
            )}

            {/* Form */}
            <div className="card mb-5 shadow-sm border-0">
                <div className="card-body">
                    <h5 className="card-title mb-3 text-primary">Add Your Own Cat Fact</h5>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Fact</label>
                            <input
                                type="text"
                                className="form-control"
                                name="fact"
                                placeholder="Type a cat fact..."
                                value={formData.fact}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Length</label>
                            <input
                                type="text"
                                className="form-control"
                                name="length"
                                placeholder="Fact length"
                                value={formData.length}
                                onChange={handleChange}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-100">
                            Add to List
                        </button>
                    </form>
                </div>
            </div>

            {/* List */}
            <div>
                <h3 className="text-secondary mb-3">Saved Facts:</h3>
                <ul className="list-group">
                    {facts.length === 0 ? (
                        <li className="list-group-item text-muted">No facts added yet!</li>
                    ) : (
                        facts.map((f, i) => (
                            <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
                                <span>{f.fact}</span>
                                <span className="badge bg-primary rounded-pill">{f.length}</span>
                            </li>
                        ))
                    )}
                </ul>

                {/* Clear */}
                {facts.length > 0 && (
                    <button
                        className="btn btn-outline-danger mt-3 w-100"
                        onClick={handleClear}
                    >
                        Clear All Facts
                    </button>
                )}
            </div>
        </div>
    );
};

export default CatFacts;
