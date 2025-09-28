import React, { useEffect, useState, useCallback } from "react";
import Header from './components/header/Header.jsx';
import Smiley from './components/smiley/Smiley.jsx';
import Results from "./components/results/results.jsx";
import './app.style.css';

export default function App() {
    const [smileys] = useState(['😀', '😊', '😎', '🤩', '😍']);
    const [votes, setVotes] = useState({});
    const [winner, setWinner] = useState({});
    const [resultsShown, setResultsShown] = useState(false);

    // ---------------------------------------------------------------------------------
    const showResults = useCallback(() => {
        const allVotes = Object.values(votes);
        
        // no votes yet
        if (!allVotes.some(count => count > 0)) {
            setWinner([]);
            setResultsShown(true);
            return;
        }
        
        const maxVotes = Math.max(...allVotes);
        
        const winners = Object.entries(votes)
            .filter(([, count]) => count === maxVotes)
            .map(([smiley, count]) => ({ smiley, votes: count }));
        
        setWinner(winners);
        setResultsShown(true);
    }, [votes]); 

    // ---------------------------------------------------------------------------------
    const clearResults = useCallback(() => {
        localStorage.removeItem('smileyVotes');
        const initialVotes = {};
        smileys.forEach(smiley => {
            initialVotes[smiley] = 0;
        });
        setVotes(initialVotes);
        setWinner([]);
        setResultsShown(false);
    }, [smileys]);

    // ---------------------------------------------------------------------------------
    useEffect(() => {
        const storedVotes = localStorage.getItem('smileyVotes');
        if (storedVotes) {
            setVotes(JSON.parse(storedVotes));
        } else {
            // if localStorage is empty
            const initialVotes = {};
            smileys.forEach(smiley => {
                initialVotes[smiley] = 0;
            });
            setVotes(initialVotes);
        }

    }, []); //didMount

    // ---------------------------------------------------------------------------------
    useEffect(() => {
        if (Object.keys(votes).length > 0) {
            localStorage.setItem('smileyVotes', JSON.stringify(votes));
        }
    }, [votes]); // didUpdate

    // ---------------------------------------------------------------------------------
    const handleVote = useCallback((smiley) => {
        setVotes(prevVotes => ({
            ...prevVotes,
            [smiley]: (prevVotes[smiley] || 0) + 1,
        }));
        setResultsShown(false);
    }, []);
    
    // ---------------------------------------------------------------------------------
    return <div className="block">
        <Header title = 'Голосування за найкращий смайлик'/>
        <div className='smiley-block'>
            { smileys.map(currentEl => {
                return <Smiley key={currentEl} 
                    value={currentEl}
                    votes={votes[currentEl] || 0}
                    onClick={() => handleVote(currentEl)}
                />
            })}
        </div>
        <button  className="results-btn" onClick={showResults}>Show Results</button>
        {resultsShown ? (<Results winner={winner}/>) : <p></p>}
        <button  className="clr-results-btn" onClick={clearResults}>Очистити результати</button>
    </div>

}
