import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./CharacterIntroduction.css";

export default function CharacterIntroduction({ avatar, onContinue}){
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const intro = gsap.timeline();
            intro
                .from(".character-eyebrow", {
                    opacity: 0,
                    y: -20,
                    duration: 0.4,
                })
                .from(
                    ".character-number",{
                        opacity: 0,
                        x: -30,
                        duration: 0.45,
                    },
                    "-=0.25"
                )
                .from(".character-name",{
                    opacity: 0,
                    y: 35,
                    duration: 0.5,
                    ease: "power3.out",
                    }, 
                    "-=0.3"
                )
                .from(".character-continue", {
                    opacity: 0,
                    y: 20,
                    duration: 0.4,
                },
                "-=0.3"
            );
        }, sectionRef);
        return () => ctx.revert();
    }, [avatar]);

    if (!avatar) return null;

    return (
        <section
            className="character-introduction"
            ref={sectionRef}
            aria-labelledby="character-introduction-title"
        >
            <div className="character-background" />
            <div className="character-overlay" />

            <div className="character-container">
                <p className="character-eyebrow">
                    <span /> Your avatar has been selected <span />
                </p>

                <div className="character-layout">
                    <div className="character-content">
                        <span className="character-number">
                            Character {avatar.number}
                        </span>
                        <p className="character-nickname">
                            {avatar.nickname}
                        </p>
                        <h1
                            className="character-name"
                            id="character-introduction-title"
                        >
                            {avatar.name}
                        </h1>
                        <p className="character-actor">
                            Portrayed by {avatar.actor}
                        </p>

                        <div className="character-details">
                            <p>{avatar.description}</p>
                        </div>

                        <button
                            className="character-continue"
                            onClick={onContinue}
                            type="button"
                        >
                            Discover the story <span>→</span>
                        </button>
                    </div>

                    <div className="character-visual">
                        <img
                            src={avatar.image}
                            alt={`${avatar.name}, portrayed by ${avatar.actor}`}
                        />

                        <span className="character-visual-caption">
                            SELECTED AVATAR
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
