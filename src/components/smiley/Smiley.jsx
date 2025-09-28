import React from "react";
import './smiley.style.css';

export default function Smiley({ value, votes, onClick }) {
    return <div className='each-smiley' onClick={onClick}>
        <span className='smiley'>{value}</span>
        <span className='smiley-votes'>{votes}</span>
    </div>
};