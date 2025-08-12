'use client'

import { useEffect, useState } from "react";

export function HomeSection(){
    const phrases=["Full-Stack Developer", "Problem Solver", "Data Analyst"];
    
    const [text, setText] = useState("");
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [letterIndex, setLetterIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentPhrase = phrases[phraseIndex];
        let typingSpeed = isDeleting ? 50 : 150;

        if (!isDeleting && letterIndex === currentPhrase.length) {
        typingSpeed = 2000; // pause before deleting
        setIsDeleting(true);
        } else if (isDeleting && letterIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }

        const timeout = setTimeout(() => {
        setText(currentPhrase.substring(0, letterIndex));
        setLetterIndex((prev) => prev + (isDeleting ? -1 : 1));
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [letterIndex, isDeleting, phraseIndex, phrases]);


    return(
        <section id="#home">
            <div className="flex ">
                <p>Hello, I&apos;m</p>
                <h1>Lucky</h1>
                <p>and I&apos;m a <span>{text}</span>
                </p>
                <p> 
                    I enjoy tackling challenges with fresh perspectives and turning ideas into practical solutions. 
                Whether it&apos;s finding a better way to do something or inventing something entirely new, I&apos;m driven by curiosity and the thrill of making ideas work in the real world.
                </p>
            </div>
        </section>
    )
}