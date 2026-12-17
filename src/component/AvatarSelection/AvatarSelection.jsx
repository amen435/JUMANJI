
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./avatar-selection.css";

const avatars = [
    {
        id: "bravestone",
        number: "01",
        name: "Dr. Smolder Bravestone",
        nickname: "The Leader",
        actor: "Dwayne Johnson",
        description:
            "A fearless explorer with extraordinary strength and confidence.",
        image: "/image/movie-guide/avatar-bravestone.jpg",
    },
    {
        id: "finbar",
        number: "02",
        name: "Franklin ‘Moose’ Finbar",
        nickname: "The Zoologist",
        actor: "Kevin Hart",
        description:
            "A loyal companion with a deep knowledge of the animal kingdom.",
        image: "/image/movie-guide/avatar-finbar.jpg",
    },
    {
        id: "oberon",
        number: "03",
        name: "Professor Sheldon Oberon",
        nickname: "The Scholar",
        actor: "Jack Black",
        description:
            "A knowledgeable explorer ready to uncover the secrets of the jungle.",
        image: "/image/movie-guide/avatar-oberon.jpg",
    },
    {
        id: "ruby",
        number: "04",
        name: "Ruby Roundhouse",
        nickname: "The Fighter",
        actor: "Karen Gillan",
        description:
            "A skilled fighter with agility, courage, and determination.",
        image: "/image/movie-guide/avatar-ruby.jpg",
    },
];

export default function AvatarSelection({ onSelect }) {
    const selectionRef = useRef(null);
    const [selectedAvatar, setSelectedAvatar] = useState(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const intro = gsap.timeline();

            intro
                .from(".avatar-eyebrow", {
                    opacity: 0,
                    y: -20,
                    duration: 0.5,
                })
                .from(
                    ".avatar-heading",
                    {
                        opacity: 0,
                        y: 35,
                        duration: 0.5,
                    },
                    "-=0.3"
                )
                .from(
                    ".avatar-card",
                    {
                        opacity: 0,
                        y: 45,
                        stagger: 0.15,
                        duration: 0.7,
                        ease: "power3.out",
                    },
                    "-=0.3"
                )
                .from(
                    ".avatar-instructions",
                    {
                        opacity: 0,
                        y: 15,
                        duration: 0.5,
                    },
                    "-=0.2"
                );
        }, selectionRef);

        return () => ctx.revert();
    }, []);

    const handleContinue = () => {
        if (!selectedAvatar) return;
        onSelect?.(selectedAvatar);
    };

    return (
        <section
            className="avatar-selection"
            ref={selectionRef}
            id="avatar-selection"
            aria-labelledby="avatar-selection-title"
        >
            <div className="avatar-background" />
            <div className="avatar-overlay" />

            <div className="avatar-container">
                <header className="avatar-header">
                    <p className="avatar-eyebrow">
                        <span /> THE WORLD OF JUMANJI <span />
                    </p>

                    <h2
                        className="avatar-heading"
                        id="avatar-selection-title"
                    >
                        CHOOSE YOUR <span>AVATAR</span>
                    </h2>

                    <p className="avatar-subheading">
                        Your adventure begins with a choice.
                    </p>
                </header>

                <div className="avatar-grid">
                    {avatars.map((avatar) => (
                        <button
                            type="button"
                            key={avatar.id}
                            className={`avatar-card ${
                                selectedAvatar?.id === avatar.id
                                    ? "selected"
                                    : ""
                            }`}
                            onClick={() => setSelectedAvatar(avatar)}
                            aria-pressed={selectedAvatar?.id === avatar.id}
                            aria-label={`${avatar.name}, portrayed by ${avatar.actor}${
                                selectedAvatar?.id === avatar.id
                                    ? ", selected"
                                    : ""
                            }`}
                        >
                            <div
                                className={`avatar-art avatar-art-${avatar.id}`}
                            >
                                <img
                                    className="avatar-image"
                                    src={avatar.image}
                                    alt=""
                                    loading="lazy"
                                />

                                <span className="avatar-number">
                                    {avatar.number}
                                </span>

                                <span className="avatar-select-label">
                                    {selectedAvatar?.id === avatar.id
                                        ? "SELECTED"
                                        : "SELECT AVATAR"}
                                </span>
                            </div>

                            <div className="avatar-card-info">
                                <span className="avatar-nickname">
                                    {avatar.nickname}
                                </span>

                                <h3>{avatar.name}</h3>
                                <p>{avatar.actor}</p>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="avatar-footer">
                    <p
                        className="avatar-instructions"
                        aria-live="polite"
                    >
                        {selectedAvatar
                            ? `${selectedAvatar.name} selected. Your adventure awaits.`
                            : "SELECT YOUR CHARACTER TO CONTINUE"}
                    </p>

                    <button
                        className="avatar-continue"
                        type="button"
                        disabled={!selectedAvatar}
                        onClick={handleContinue}
                    >
                        ENTER THE JUNGLE <span>→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
