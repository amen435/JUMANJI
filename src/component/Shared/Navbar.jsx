import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAudio } from "./AudioController";
import "./Navbar.css";

const adventureStages = [
    {
        key: "avatar",
        label: "AVATAR",
    },
    {
        key: "character",
        label: "CHARACTER",
    },
    {
        key: "movie",
        label: "THE FILM",
    },
    {
        key: "game",
        label: "THE GAME",
    },
    {
        key: "mission",
        label: "MISSION 01",
    },
    {
        key: "mission-two",
        label: "COMPLETE",
    },
];

export default function Navbar({
    currentStage = "avatar",
    backTo = null,
}) {
    const navigate = useNavigate();
    const location = useLocation();

    const {
        soundEnabled,
        audioError,
        toggleSound,
    } = useAudio();

    const activeStageIndex = adventureStages.findIndex(
        (stage) => stage.key === currentStage
    );

    const currentStageIndex =
        activeStageIndex >= 0 ? activeStageIndex : 0;

    const progressPercent =
        ((currentStageIndex + 1) / adventureStages.length) * 100;

    const currentStageLabel =
        adventureStages[currentStageIndex].label;

    function handleBack() {
        if (backTo) {
            navigate(backTo);
        }
    }

    function handleMovieGuide() {
        navigate("/movie-guide", {
            state: {
                returnTo: location.pathname,
            },
        });
    }

    return (
        <header className="site-navbar">
            <div className="site-navbar-inner">
                <div className="site-navbar-left">
                    {backTo && (
                        <button
                            className="site-navbar-back"
                            type="button"
                            onClick={handleBack}
                            aria-label="Go back to the previous stage"
                        >
                            <span aria-hidden="true">←</span>

                            <span className="site-navbar-back-label">
                                BACK
                            </span>
                        </button>
                    )}

                    <Link
                        className="site-navbar-brand"
                        to="/"
                        aria-label="Jumanji home"
                    >
                        <span className="site-navbar-brand-title">
                            JUMANJI
                        </span>

                        <span className="site-navbar-brand-subtitle">
                            WELCOME TO THE JUNGLE
                        </span>
                    </Link>
                </div>

                <div
                    className="site-navbar-progress"
                    aria-label={`Adventure progress: ${currentStageLabel}, stage ${currentStageIndex + 1} of ${adventureStages.length}`}
                >
                    <span
                        className="site-navbar-stage"
                        aria-live="polite"
                    >
                        {currentStageLabel}
                    </span>

                    <span className="site-navbar-progress-count">
                        {String(currentStageIndex + 1).padStart(2, "0")}
                        {" / "}
                        {String(adventureStages.length).padStart(2, "0")}
                    </span>

                    <span
                        className="site-navbar-progress-track"
                        aria-hidden="true"
                    >
                        <span
                            className="site-navbar-progress-fill"
                            style={{
                                width: `${progressPercent}%`,
                            }}
                        />
                    </span>
                </div>

                <nav
                    className="site-navbar-actions"
                    aria-label="Adventure navigation"
                >
                    <button
                        className="site-navbar-guide"
                        type="button"
                        onClick={handleMovieGuide}
                    >
                        MOVIE GUIDE
                    </button>

                    <button
                        className="site-navbar-sound"
                        type="button"
                        onClick={toggleSound}
                        aria-label={
                            soundEnabled
                                ? "Turn sound off"
                                : "Turn sound on"
                        }
                        aria-pressed={soundEnabled}
                    >
                        <span aria-hidden="true">
                            {soundEnabled ? "🔊" : "🔇"}
                        </span>

                        <span className="site-navbar-sound-label">
                            {soundEnabled
                                ? "SOUND ON"
                                : "SOUND OFF"}
                        </span>
                    </button>
                </nav>
            </div>

            {audioError && (
                <p
                    className="site-navbar-audio-error"
                    role="status"
                >
                    Audio could not start.
                </p>
            )}
        </header>
    );
}
