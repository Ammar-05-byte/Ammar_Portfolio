"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TypewriterProps {
    phrases: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseDuration?: number;
    className?: string;
}

export function Typewriter({
    phrases,
    typingSpeed = 100,
    deletingSpeed = 50,
    pauseDuration = 2000,
    className = "",
}: TypewriterProps) {
    const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        const act = () => {
            const fullText = phrases[currentPhraseIndex];

            if (isDeleting) {
                setCurrentText(fullText.substring(0, currentText.length - 1));
            } else {
                setCurrentText(fullText.substring(0, currentText.length + 1));
            }

            let speed = isDeleting ? deletingSpeed : typingSpeed;

            // When string is fully typed
            if (!isDeleting && currentText === fullText) {
                speed = pauseDuration; // wait before deleting
                setIsDeleting(true);
            }
            // When string is fully deleted
            else if (isDeleting && currentText === "") {
                setIsDeleting(false);
                setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
                speed = 500; // brief pause before next phrase starts typing
            }

            timeout = setTimeout(act, speed);
        };

        timeout = setTimeout(act, typingSpeed);

        return () => clearTimeout(timeout);
    }, [currentText, isDeleting, currentPhraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration]);

    return (
        <span className={`inline-flex items-center ${className}`}>
            <span>{currentText}</span>
            <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="ml-[2px] inline-block h-[1.1em] w-[2px] bg-bronze mix-blend-difference"
            />
        </span>
    );
}
