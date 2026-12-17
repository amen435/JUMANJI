import { useEffect, useRef } from "react";
import { 
    Link, 
    useNavigate,

 } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import BoardAnimation from "./BoardAnimation";
import { useAudio } from "../Shared/AudioController";
import "./hero.css";

gsap.registerPlugin(ScrollTrigger);

export default function HeroBoard() {
    const sectionRef = useRef(null);
    const boardRef = useRef(null);
    const titleRef = useRef(null);
    const jungleRef = useRef(null);

    const navigate = useNavigate();

    const {
        soundEnabled,
        audioError,
        toggleSound,
    } = useAudio();

    useEffect(() => {
        const ctx = gsap.context(() => {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1,
                },
            });

            timeline
                .to(
                    ".jungle-background",
                    {
                        scale: 1,
                        duration: 1.5,
                        ease: "none",
                    },
                    0
                )
                .to(
                    titleRef.current,
                    {
                        opacity: 0,
                        y: -70,
                        duration: 0.3,
                    },
                    0
                )
                .to(
                    boardRef.current,
                    {
                        scale: 1.35,
                        rotation: -8,
                        y: -100,
                        duration: 0.8,
                    },
                    0.2
                )
                .to(
                    jungleRef.current,
                    {
                        opacity: 1,
                        scale: 1.15,
                        duration: 1,
                    },
                    0.7
                )
                .to(
                    boardRef.current,
                    {
                        opacity: 0,
                        scale: 1.8,
                        duration: 0.5,
                    },
                    1.2
                );
        }, sectionRef);

        return () => {
            ctx.revert();
        };
    }, []);
    function goToAvatars() {
        navigate("/avatar");
    }

    return (
        <main aria-labelledby="hero-experience-title">
            <section
                className="hero-section"
                ref={sectionRef}
            >
                <div className="hero-stage">
                    <div className="jungle-background" />
                    <div className="hero-background-overlay" />

                    <div
                        className="jungle-reveal"
                        ref={jungleRef}
                    >
                        <div className="jungle-message">
                            <p>THE GAME HAS AWAKENED</p>

                            <h2>Welcome to the Jungle</h2>

                            <span>
                                Your adventure begins here.
                            </span>
                        </div>
                    </div>

                    <header className="hero-topbar">
                        <Link
                            className="hero-logo"
                            to="/"
                        >
                            JUMANJI<span>.</span>
                        </Link>

                        <button
                            className="sound-button"
                            type="button"
                            onClick={toggleSound}
                            aria-label={
                                soundEnabled
                                    ? "Turn sound off"
                                    : "Turn sound on"
                            }
                            aria-pressed={soundEnabled}
                        >
                            {soundEnabled ? "🔊" : "🔇"}
                        </button>
                    </header>

                    <div
                        className="hero-content"
                        ref={titleRef}
                    >
                        <p className="hero-eyebrow">
                            A WORLD BEYOND THE ORDINARY
                        </p>

                        <h1 id="hero-experience-title">
                            THE GAME
                            <br />
                            IS CALLING.
                        </h1>

                        <p className="hero-description">
                            An ancient game. A mysterious jungle.
                            <br />
                            One adventure waiting to begin.
                        </p>

                        <div className="scroll-prompt">
                            <span>
                                SCROLL TO AWAKEN THE GAME
                            </span>

                            <span className="scroll-arrow">
                                ↓
                            </span>
                        </div>
                    </div>

                    <div
                        className="board-wrap"
                        ref={boardRef}
                    >
                        <div className="game-board">
                            <div className="board-inner">
                                <span className="board-small">
                                    WELCOME TO
                                </span>

                                <span className="board-title">
                                    JUMANJI
                                </span>

                                <span className="board-subtitle">
                                    A GAME FOR THOSE WHO SEEK
                                    <br />
                                    TO FIND A WAY OUT
                                </span>

                                <div
                                    className="board-symbols"
                                    aria-hidden="true"
                                >
                                    <span>✦</span>
                                    <span>◆</span>
                                    <span>✧</span>
                                    <span>◆</span>
                                    <span>✦</span>
                                </div>

                                <span className="board-bottom">
                                    ROLL THE DICE
                                </span>
                            </div>
                        </div>
                    </div>

                    {audioError && (
                        <p
                            className="audio-error"
                            role="status"
                        >
                            Audio could not start. Check your audio files.
                        </p>
                    )}

                    <div className="hero-corner-label">
                        ENTER THE WORLD . 001
                    </div>
                </div>
            </section>

            <BoardAnimation onSkip={goToAvatars}/>
        </main>
    );
}
