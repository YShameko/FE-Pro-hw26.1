import React from "react";
import Smiley from "../smiley/Smiley";
import './results.style.css';

export default function Results({ winner }) {
    console.log(winner);
    return <div className="results-block">
        <h2>Результати голосування:</h2>
        {winner.length > 0 ? (
            winner.length > 1 ? (
                <div>
                    <h3>Найбільш популярні:</h3>
                    <div className="smiley-block">
                        {winner.map(currentEl => {
                            return <Smiley key={currentEl.smiley} 
                                value={currentEl.smiley}
                                votes={currentEl.votes}
                        />
                        })}
                        <p>Кількість голосів: {winner[0].votes}</p>
                    </div>
                </div>
            ) : (
                <div>
                    <h3>Переможець:</h3>
                    <div className="smiley-block">
                        {winner.map(currentEl => {
                            return <Smiley key={currentEl.smiley} 
                                value={currentEl.smiley}
                                votes={currentEl.votes}
                        />
                        })}
                        <p>Кількість голосів: {winner[0].votes}</p>
                    </div>
                </div>
            )
        ) : (
            <h3>Поки ще немає голосів!</h3>
        )}
    </div>
}