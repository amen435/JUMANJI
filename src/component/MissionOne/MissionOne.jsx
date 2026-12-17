
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./MissionOne.css";

const paths = [
    {
        id: "river",
        name: "THE RIVER PATH",
        description: "A narrow trail beside the rushing water.",
    },
    {
        id: "sunlight",
        name: "THE SUNLIT PATH",
        description: "Ancient stone steps touched by golden sunlight.",
    },
    {
        id: "vines",
        name: "THE OVERGROWN PATH",
        description: "A dark trail hidden beneath thick jungle vines.",
    },
];

const treasures = [
    {
        id: "gold",
        name: "THE GOLDEN RELIC",
        description: "An ancient golden artifact.",
        symbol: "✧",
    },
    {
        id: "jaguar-eye",
        name: "THE JAGUAR'S EYE",
        description: "A mysterious jewel bearing the mark of Jumanji.",
        symbol: "◆",
    },
    {
        id: "stone",
        name: "THE ANCIENT STONE",
        description: "A mysterious stone from the temple.",
        symbol: "◇",
    },
];

const missionProgress = {
    briefing: {
        step: "01",
        label: "BRIEFING",
        percent: "25%",
    },
    challenge: {
        step: "02",
        label: "JUNGLE PATH",
        percent: "50%",
    },
    retry: {
        step: "02",
        label: "JUNGLE PATH",
        percent: "50%",
    },
    temple: {
        step: "03",
        label: "ANCIENT TEMPLE",
        percent: "75%",
    },
    jewel: {
        step: "04",
        label: "JAGUAR'S EYE",
        percent: "90%",
    },
    "jewel-retry": {
        step: "04",
        label: "JAGUAR'S EYE",
        percent: "90%",
    },
    success: {
        step: "05",
        label: "MISSION COMPLETE",
        percent: "100%",
    },
};

export default function MissionOne({ onContinue }) {
    const sectionRef = useRef(null);
    const [stage, setStage] = useState("briefing");

    const handlePathSelect = (pathId) => {
        if (pathId === "sunlight") {
            setStage("temple");
        } else {
            setStage("retry");
        }
    };
    
    const handleTreasureSelect = (treasureId) => {
        if (treasureId === "jaguar-eye") {
            setStage("success");
        } else {
            setStage("jewel-retry");
        }
    };

    const currentProgress = missionProgress[stage];

    
    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const selectors = {
            briefing: [
                ".mission-eyebrow",
                ".mission-number",
                ".mission-title",
                ".mission-description",
                ".mission-objective",
                ".mission-start",
            ],
            challenge: [
                ".challenge-eyebrow",
                ".challenge-title",
                ".challenge-clue",
            ],
            retry: [
                ".challenge-eyebrow",
                ".challenge-title",
                ".challenge-clue",
                ".challenge-feedback",
            ],
            temple: [
                ".temple-eyebrow",
                ".temple-title",
                ".temple-description",
                ".temple-enter",
            ],
            jewel: [
                ".jewel-eyebrow",
                ".jewel-title",
                ".jewel-clue",
            ],
            "jewel-retry": [
                ".jewel-eyebrow",
                ".jewel-title",
                ".jewel-clue",
                ".jewel-feedback",
            ],
            success: [
                ".success-eyebrow",
                ".success-title",
                ".success-description",
                ".success-continue",
            ],
        };

        const ctx = gsap.context(() => {
            const targets = (selectors[stage] || [])
                .flatMap((selector) =>
                    Array.from(section.querySelectorAll(selector))
                );

            if (targets.length > 0) {
                gsap.from(targets, {
                    opacity: 0,
                    y: 18,
                    duration: 0.45,
                    stagger: 0.06,
                    ease: "power2.out",
                });
            }
        }, section);

        return () => ctx.revert();
    }, [stage]);


    return (
        <section
            className="mission-one"
            ref={sectionRef}
            aria-label="Mission 01: The Lost Jewel"
        >
            <div className="mission-background" />
            <div className="mission-overlay" />

            <div className="mission-container">

                <div
                    className="mission-progress"
                    aria-label={`Mission progress: ${currentProgress.label}`}
                    aria-live="polite"
                >
                    <span className="mission-progress-title">
                        MISSION 01
                    </span>

                    <span className="mission-progress-stage">
                        {currentProgress.step} / 05 · {currentProgress.label}
                    </span>

                    <span
                        className="mission-progress-track"
                        aria-hidden="true"
                    >
                        <span
                            className="mission-progress-fill"
                            style={{
                                width: currentProgress.percent,
                            }}
                        />
                    </span>
                </div>

                {stage === "briefing" && (
                    <>
                        <p className="mission-eyebrow">
                            <span /> YOUR ADVENTURE CONTINUES <span />
                        </p>

                        <div className="mission-content">
                            <p className="mission-number">
                                MISSION 01 / THE JAGUAR'S EYE
                            </p>

                            <h1 className="mission-title">
                                THE LOST
                                <br />
                                <span>JEWEL</span>
                            </h1>

                            <p className="mission-subtitle">
                                THE FATE OF JUMANJI IS IN YOUR HANDS
                            </p>

                            <div className="mission-description">
                                <p>
                                    Adventurer, your journey has only just begun.
                                    The legendary Jaguar's Eye has been taken
                                    from its rightful place.
                                </p>

                                <p>
                                    Your task is to help restore the jewel and
                                    break the curse threatening Jumanji.
                                </p>
                            </div>

                            <div className="mission-objective">
                                <span>YOUR MISSION OBJECTIVE</span>
                                <p>
                                    Recover the Jaguar's Eye and return it
                                    to the Jaguar statue.
                                </p>
                            </div>

                            <button
                                className="mission-start"
                                type="button"
                                onClick={() => setStage("challenge")}
                            >
                                ACCEPT THE MISSION <span>→</span>
                            </button>
                        </div>
                    </>
                )}

                {(stage === "challenge" || stage === "retry") && (
                    <div className="challenge-screen">
                        <p className="challenge-eyebrow">
                            MISSION 01 <span> / </span> JUNGLE PATH
                        </p>

                        <h1 className="challenge-title">
                            CHOOSE YOUR
                            <br />
                            <span>PATH</span>
                        </h1>

                        <div className="challenge-clue">
                            <span> NIGEL'S CLUE </span>
                            <p>
                                "Not every path leads to safety, adventurer.
                                Look for the ancient stone steps warmed by
                                the sunlight. They will guide you forward."
                            </p>
                        </div>

                        <p className="path-instruction">
                            WHICH PATH WILL YOU TAKE?
                        </p>

                        <div className="path-grid">
                            {paths.map((path, index) => (
                                <button
                                    className="path-card"
                                    type="button"
                                    key={path.id}
                                    onClick={() => handlePathSelect(path.id)}
                                >
                                    <span className="path-number">
                                        0{index + 1}
                                    </span>

                                    <h2>{path.name}</h2>

                                    <p>{path.description}</p>

                                    <span className="path-arrow">EXPLORE →</span>
                                </button>
                            ))}
                        </div>

                        {stage === "retry" && (
                            <p className="challenge-feedback" role="status">
                                That path doesn't look safe. Study Nigel's
                                clue and try another route!
                            </p>
                        )}
                    </div>
                )}
                {stage === "temple" && (
                    <div className="temple-screen">
                        <p className="temple-eyebrow">
                            <span /> ANCIENT TEMPLE DISCOVERED <span />
                        </p>

                        <h1 className="temple-title">
                            THE TEMPLE
                            <br />
                            <span>OF JUMANJI</span>
                        </h1>

                        <div className="temple-description">
                            <p>
                                You've reached the ancient temple, adventurer.
                                Beyond these walls lies the treasure you've been
                                searching for.
                            </p>

                            <p>
                                Three mysterious artifacts await you.
                                Choose carefully. Only one is the Jaguar's Eye.
                            </p>
                        </div>

                        <div className="temple-warning">
                            <span>NEW OBJECTIVE</span>
                            <p>Find the legendary Jaguar's Eye.</p>
                        </div>

                        <button
                            className="temple-enter"
                            type="button"
                            onClick={() => setStage("jewel")}
                        >
                            ENTER THE TEMPLE <span>→</span>
                        </button>
                    </div>
                )}
                {(stage === "jewel" || stage === "jewel-retry") && (
                    <div className="jewel-screen">
                        <p className="jewel-eyebrow">
                            MISSION 01 / THE TREASURE CHAMBER
                        </p>

                        <h1 className="jewel-title">
                            FIND THE
                            <br />
                            <span>JAGUAR'S EYE</span>
                        </h1>

                        <div className="jewel-clue">
                            <span>NIGEL'S FINAL CLUE</span>
                            <p>
                                "Look beyond the gold and ordinary stones.
                                The treasure you seek carries the symbol of
                                the mighty Jaguar."
                            </p>
                        </div>

                        <p className="jewel-instruction">
                            SELECT THE ARTIFACT YOU BELIEVE IS THE JAGUAR'S EYE.
                        </p>

                        <div className="treasure-grid">
                            {treasures.map((treasure, index) => (
                                <button
                                    key={treasure.id}
                                    type="button"
                                    className="treasure-card"
                                    onClick={() => handleTreasureSelect(treasure.id)}
                                >
                                    <span className="treasure-number">
                                        0{index + 1}
                                    </span>

                                    <span className="treasure-symbol">
                                        {treasure.symbol}
                                    </span>

                                    <h2>{treasure.name}</h2>

                                    <p>{treasure.description}</p>

                                    <span className="treasure-action">
                                        SELECT ARTIFACT →
                                    </span>
                                </button>
                            ))}
                        </div>

                        {stage === "jewel-retry" && (
                            <p className="jewel-feedback" role="status">
                                That's not the treasure we're looking for.
                                Study Nigel's clue and try again!
                            </p>
                        )}
                    </div>
                )}
                {stage === "success" && (
                    <div className="mission-success">
                        <p className="success-eyebrow">
                            <span /> MISSION PROGRESS <span />
                        </p>

                        <h1 className="success-title">
                            WELL DONE,
                            <br />
                            <span>ADVENTURER!</span>
                        </h1>

                        <div className="success-description">
                            <p>
                                You discovered the Jaguar's Eye hidden within
                                the ancient temple.
                            </p>

                            <p>
                                The treasure has been recovered. Your mission
                                to restore Jumanji is one step closer to completion!
                            </p>
                        </div>

                        <button
                            className="success-continue"
                            type="button"
                            onClick={onContinue}
                        >
                            CONTINUE ADVENTURE <span>→</span>
                        </button>
                    </div>
                )}

            </div>
        </section>
    );
}
