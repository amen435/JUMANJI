
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./GameIntroduction.css";

export default function GameIntroduction({ onContinue }) {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const ctx = gsap.context(() => {
            gsap.timeline()
                .from(".game-eyebrow", {
                    opacity: 0,
                    y: -20,
                    duration: 0.5,
                })
                .from(".game-guide-label", {
                    opacity: 0,
                    x: -25,
                    duration: 0.5,
                })
                .from(".game-title", {
                    opacity: 0,
                    y: 35,
                    duration: 0.7,
                    ease: "power3.out",
                })
                .from(".game-description", {
                    opacity: 0,
                    y: 20,
                    duration: 0.6,
                })
                .from(".game-objective", {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                })
                .from(".game-continue", {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                });
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section
            className="game-introduction"
            ref={sectionRef}
            aria-labelledby="game-introduction-title"
        >
            <div className="game-background" />
            <div className="game-overlay" />

            <div className="game-container">
                <p className="game-eyebrow">
                    <span /> WELCOME TO THE GAME <span />
                </p>

                <div className="game-content">
                    <p className="game-guide-label">
                        YOUR GUIDE
                    </p>

                    <h1
                        className="game-title"
                        id="game-introduction-title"
                    >
                        NIGEL
                        <br />
                        <span>BILLINGSLEY</span>
                    </h1>

                    <p className="game-role">
                        NON-PLAYER CHARACTER (NPC) FIELD GUIDE · JUMANJI
                    </p>

                    <div className="game-description">
                        <p>
                            Welcome, adventurer. You've entered a world
                            unlike anything you've ever known.
                        </p>

                        <p>
                            The jungle is full of mysteries, unexpected
                            challenges, and secrets waiting to be uncovered.
                            Your journey will require courage, teamwork,
                            and clever decisions.
                        </p>
                    </div>

                    <div className="game-objective">
                        <span>YOUR OBJECTIVE</span>
                        <p>
                            Complete the mission, overcome the challenges,
                            and find your way through Jumanji.
                        </p>
                    </div>

                    <button
                        className="game-continue"
                        type="button"
                        onClick={onContinue}
                    >
                        BEGIN YOUR MISSION <span>→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
