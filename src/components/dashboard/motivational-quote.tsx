'use client';

import { useEffect, useState } from 'react';

const quotes = [
    "The secret of getting ahead is getting started.",
    "It does not matter how slowly you go as long as you do not stop.",
    "Believe you can and you're halfway there.",
    "The only bad workout is the one that didn't happen.",
    "Success is the sum of small efforts, repeated day in and day out."
];

export function MotivationalQuote() {
    const [quote, setQuote] = useState('');

    useEffect(() => {
        setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    }, []);

    return (
        <div className="bg-primary/10 border-l-4 border-primary text-primary-foreground p-4 rounded-r-lg">
            <p className="text-lg italic text-primary">{quote}</p>
        </div>
    )
}
