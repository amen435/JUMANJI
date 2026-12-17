
import "./MissionComplete.css";

export default function MissionComplete({ onPlayAgain }) {
    return (
        <section
            className="mission-complete"
            aria-labelledby="mission-complete-title"
        >
            <div className="mission-complete-content">
                <p className="mission-complete-eyebrow">
                    JUMANJI • ADVENTURE COMPLETE
                </p>

                <h1 id="mission-complete-title">
                    THE JAGUAR'S EYE HAS BEEN FOUND
                </h1>

                <p>
                    You faced the jungle, solved its challenges,
                    and recovered the legendary jewel.
                    Your adventure has become part of Jumanji's story.
                </p>

                <h2>WELL PLAYED, ADVENTURER.</h2>

                <button type="button" onClick={onPlayAgain}>
                    PLAY AGAIN →
                </button>
            </div>
        </section>
    );
}
