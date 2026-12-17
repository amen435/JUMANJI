import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./MovieOverview.css";

export default function MovieOverview({
    onContinue,
    onExplore,
}) {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.timeline()
                .from(".movie-eyebrow", {
                    opacity: 0,
                    y: -20,
                    duration: 0.4,
                })
                .from(
                    ".movie-title",
                    {
                        opacity: 0,
                        y: 35,
                        duration: 0.55,
                        ease: "power4.out",
                    },
                    "-=0.25"
                )
                .from(
                    ".movie-description",
                    {
                        opacity: 0,
                        y: 20,
                        duration: 0.45,
                    },
                    "-=0.3"
                )
                .from(
                    ".movie-meta",
                    {
                        opacity: 0,
                        y: 15,
                        duration: 0.4,
                    },
                    "-=0.3"
                )
                .from(
                    ".movie-actions",
                    {
                        opacity: 0,
                        y: 18,
                        duration: 0.4,
                    },
                    "-=0.25"
                );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            className="movie-overview"
            ref={sectionRef}
            aria-labelledby="movie-overview-title"
        >
            <div className="movie-background" />
            <div className="movie-overlay" />

            <div className="movie-container">
                <p className="movie-eyebrow">
                    <span />
                    Your Adventure Continues
                    <span />
                </p>

                <div className="movie-content">
                    <p className="movie-label">
                        The Film
                    </p>

                    <h1
                        className="movie-title"
                        id="movie-overview-title"
                    >
                        JUMANJI:
                        <br />
                        <span>WELCOME TO THE JUNGLE</span>
                    </h1>

                    <div className="movie-meta">
                        <span>2017</span>
                        <span>Adventure</span>
                        <span>Comedy</span>
                        <span>Fantasy</span>
                    </div>

                    <div className="movie-description">
                        <p>
                            Four teenagers discover an old video game
                            console and find themselves transported into
                            the mysterious world of Jumanji.
                        </p>

                        <p>
                            Trapped inside the game as their chosen
                            avatars, they must work together, overcome
                            dangerous challenges, and find a way back home.
                        </p>
                    </div>

                    <div className="movie-actions">
                        <button
                            className="movie-continue"
                            onClick={onContinue}
                            type="button"
                        >
                            MEET YOUR GUIDE
                            <span aria-hidden="true">→</span>
                        </button>

                        <button
                            className="movie-guide-button"
                            onClick={onExplore}
                            type="button"
                        >
                            EXPLORE THE MOVIE
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
