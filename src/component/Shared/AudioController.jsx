import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, } from "react";

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
    const musicRef = useRef(null);
    const ambienceRef = useRef(null);

    const [soundEnabled, setSoundEnabled] = useState(false);
    const [audioError, setAudioError] = useState(false);

    useEffect(() => {
        const music = musicRef.current;
        const ambience = ambienceRef.current;

        if (music) {
            music.volume = 0.35;
        }

        if (ambience) {
            ambience.volume = 0.2;
        }

        return () => {
            music?.pause();
            ambience?.pause();
        };
    }, []);

    const toggleSound = useCallback(async () => {
        const music = musicRef.current;
        const ambience = ambienceRef.current;

        if (!music || !ambience) {
            return;
        }

        if (soundEnabled) {
            music.pause();
            ambience.pause();
            setSoundEnabled(false);
            return;
        }

        try {
            await Promise.all([
                music.play(),
                ambience.play(),
            ]);

            setSoundEnabled(true);
            setAudioError(false);
        } catch (error) {
            console.error("Audio playback failed:", error);

            music.pause();
            ambience.pause();

            setSoundEnabled(false);
            setAudioError(true);
        }
    }, [soundEnabled]);

    const handleAudioError = useCallback(() => {
        setAudioError(true);
    }, []);

    const audioValue = useMemo(
        () => ({
            soundEnabled,
            audioError,
            toggleSound,
        }),
        [soundEnabled, audioError, toggleSound]
    );

    return (
        <AudioContext.Provider value={audioValue}>
            <audio
                ref={musicRef}
                src="/audio/adventure-music.mp3"
                loop
                preload="none"
                onError={handleAudioError}
                aria-hidden="true"
            />

            <audio
                ref={ambienceRef}
                src="/audio/jungle-ambience.mp3"
                loop
                preload="none"
                onError={handleAudioError}
                aria-hidden="true"
            />

            {children}
        </AudioContext.Provider>
    );
}

// The provider and its hook intentionally share this audio module.
// oxlint-disable-next-line react/only-export-components
export function useAudio() {
    const audio = useContext(AudioContext);

    if (!audio) {
        throw new Error(
            "useAudio must be used inside an AudioProvider."
        );
    }

    return audio;
}
