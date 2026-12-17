import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 108;
const REDUCED_MOTION_FRAME = 44; // Open board with glowing emerald centerpiece

const CHAPTERS = [
    {
        eyebrow: "CHAPTER 01",
        title: "THE ANCIENT BOARD",
        subtitle: "Carved from dark jungle wood. Waiting to be opened.",
    },
    {
        eyebrow: "CHAPTER 02",
        title: "THE SEALS BREAK",
        subtitle: "Once you roll, the game does not stop.",
    },
    {
        eyebrow: "CHAPTER 03",
        title: "WELCOME TO THE JUNGLE",
        subtitle: "The portal awakens. Choose your avatar below.",
    },
];

function getFramePath(index) {
    const num = String(index + 1).padStart(3, "0");
    return `/frames/frame_${num}.webp`;
}

export default function BoardAnimation({ onSkip }) {
    const sectionRef = useRef(null);
    const stageRef = useRef(null);
    const frameCanvasRef = useRef(null);
    const progressBarRef = useRef(null);
    const exitOverlayRef = useRef(null);
    const emeraldGlowRef = useRef(null);

    const [activeChapter, setActiveChapter] = useState(0);
    const [loadProgress, setLoadProgress] = useState(0);

    useEffect(() => {
        const section = sectionRef.current;
        const stage = stageRef.current;
        const frameCanvas = frameCanvasRef.current;
        if (!section || !stage || !frameCanvas) return;

        const ctx2d = frameCanvas.getContext("2d", { alpha: false });
        if (!ctx2d) return;

        // 1. Frame sequence storage + progressive preload
        const frames = new Array(TOTAL_FRAMES).fill(null);
        const state = {
            currentFrame: 0,
            scrollProgress: 0,
        };
        let isDisposed = false;
        let loadedCount = 0;

        const findNearestLoaded = (targetIdx) => {
            if (frames[targetIdx]?.complete && frames[targetIdx].naturalWidth > 0) {
                return frames[targetIdx];
            }
            for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
                const prev = targetIdx - offset;
                if (
                    prev >= 0 &&
                    frames[prev]?.complete &&
                    frames[prev].naturalWidth > 0
                ) {
                    return frames[prev];
                }
                const next = targetIdx + offset;
                if (
                    next < TOTAL_FRAMES &&
                    frames[next]?.complete &&
                    frames[next].naturalWidth > 0
                ) {
                    return frames[next];
                }
            }
            return null;
        };

        const drawFrame = (index) => {
            const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
            const img = findNearestLoaded(clamped);
            if (!img) return;

            const cw = frameCanvas.width;
            const ch = frameCanvas.height;
            if (!cw || !ch) return;

            const iw = img.naturalWidth;
            const ih = img.naturalHeight;
            const scale = Math.max(cw / iw, ch / ih);
            const dw = iw * scale;
            const dh = ih * scale;
            const dx = (cw - dw) * 0.5;
            const dy = (ch - dh) * 0.5;

            ctx2d.drawImage(img, dx, dy, dw, dh);
        };

        const sizeFrameCanvas = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
            const w = Math.max(1, Math.floor(stage.clientWidth * dpr));
            const h = Math.max(1, Math.floor(stage.clientHeight * dpr));
            if (frameCanvas.width !== w || frameCanvas.height !== h) {
                frameCanvas.width = w;
                frameCanvas.height = h;
                drawFrame(Math.round(state.currentFrame));
            }
        };

        const loadImage = (idx) =>
            new Promise((resolve) => {
                if (isDisposed) {
                    resolve();
                    return;
                }
                const img = new Image();
                img.decoding = "async";
                img.onload = () => {
                    if (isDisposed) {
                        resolve();
                        return;
                    }

                    frames[idx] = img;
                    loadedCount += 1;
                    setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
                    if (idx === Math.round(state.currentFrame) || loadedCount === 1) {
                        drawFrame(Math.round(state.currentFrame));
                    }
                    resolve();
                };
                img.onerror = () => {
                    if (isDisposed) {
                        resolve();
                        return;
                    }

                    loadedCount += 1;
                    setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
                    resolve();
                };
                img.src = getFramePath(idx);
            });

        const preloadSequence = async () => {
            const priorityIndices = [0, 18, 36, 44, 62, 80, 96, TOTAL_FRAMES - 1];
            const prioritySet = new Set(priorityIndices);
            await Promise.all(priorityIndices.map(loadImage));

            const remaining = [];
            for (let i = 0; i < TOTAL_FRAMES; i++) {
                if (!prioritySet.has(i)) remaining.push(i);
            }

            const batchSize = 8;
            for (let i = 0; i < remaining.length; i += batchSize) {
                if (isDisposed) break;
                await Promise.all(remaining.slice(i, i + batchSize).map(loadImage));
            }
        };
        preloadSequence();

        // 2. Mouse parallax + GSAP ScrollTrigger
        const mouseTarget = { x: 0, y: 0 };
        const mouseSmooth = { x: 0, y: 0 };

        const handlePointerMove = (e) => {
            const rect = section.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
            mouseTarget.x = nx;
            mouseTarget.y = ny;
        };
        window.addEventListener("pointermove", handlePointerMove, {
            passive: true,
        });

        sizeFrameCanvas();

        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.to(state, {
                currentFrame: TOTAL_FRAMES - 1,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0.6,
                    onUpdate: (self) => {
                        const p = self.progress;
                        state.scrollProgress = p;

                        drawFrame(Math.round(state.currentFrame));

                        if (progressBarRef.current) {
                            progressBarRef.current.style.transform = `scaleX(${p})`;
                        }

                        if (p < 0.3) setActiveChapter(0);
                        else if (p < 0.68) setActiveChapter(1);
                        else setActiveChapter(2);

                        const emeraldIntensity =
                            p < 0.3
                                ? 0.08
                                : p < 0.7
                                ? 0.08 + ((p - 0.3) / 0.4) * 0.75
                                : 0.83 - ((p - 0.7) / 0.3) * 0.55;

                        if (emeraldGlowRef.current) {
                            emeraldGlowRef.current.style.opacity = String(
                                Math.max(0, (emeraldIntensity - 0.1) * 0.75)
                            );
                        }

                        if (exitOverlayRef.current) {
                            const fade = p > 0.84 ? (p - 0.84) / 0.16 : 0;
                            exitOverlayRef.current.style.opacity = String(
                                Math.min(1, Math.max(0, fade))
                            );
                        }
                    },
                },
            });
        });

        mm.add("(prefers-reduced-motion: reduce)", () => {
            state.currentFrame = REDUCED_MOTION_FRAME;
            drawFrame(REDUCED_MOTION_FRAME);
            setActiveChapter(1);
        });

        // 3. Resize & subtle 2.5D depth parallax loop
        window.addEventListener("resize", sizeFrameCanvas);

        let rafId = 0;
        const animate = () => {
            rafId = requestAnimationFrame(animate);

            mouseSmooth.x += (mouseTarget.x - mouseSmooth.x) * 0.05;
            mouseSmooth.y += (mouseTarget.y - mouseSmooth.y) * 0.05;

            const depthScale = 1.03 + state.scrollProgress * 0.04;
            const px = -mouseSmooth.x * 10;
            const py = -mouseSmooth.y * 7;
            frameCanvas.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) scale(${depthScale.toFixed(4)})`;
        };
        animate();

        return () => {
            isDisposed = true;
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", sizeFrameCanvas);
            window.removeEventListener("pointermove", handlePointerMove);
            mm.revert();
        };
    }, []);

    const current = CHAPTERS[activeChapter];

    return (
        <section
            className="board-3d-section"
            ref={sectionRef}
            aria-labelledby="board-opening-title"
        >
            <div className="board-3d-stage" ref={stageRef}>
                <canvas
                    className="board-3d-frame-canvas"
                    ref={frameCanvasRef}
                    role="img"
                    aria-label="Animated Jumanji board opening sequence"
                />

                <div className="board-3d-emerald-glow" ref={emeraldGlowRef} />
                <div className="board-3d-vignette" />
                <div className="board-3d-exit-bridge" ref={exitOverlayRef} />

                <div className="board-3d-hud">
                    <div className="board-3d-caption" key={activeChapter}>
                        <p className="board-3d-eyebrow">{current.eyebrow}</p>
                        <h2 id="board-opening-title">
                            {current.title}
                        </h2>
                        <p className="board-3d-subtitle">{current.subtitle}</p>
                    </div>

                    <div className="board-3d-controls">
                        <div className="board-3d-progress-wrap">
                            <div className="board-3d-progress-track">
                                <div
                                    className="board-3d-progress-bar"
                                    ref={progressBarRef}
                                />
                            </div>
                            {loadProgress < 100 && (
                                <span
                                    className="board-3d-loading"
                                    role="status"
                                    aria-live="polite"
                                >
                                    LOADING SCENE {loadProgress}%
                                </span>
                            )}
                        </div>

                        <button
                            type="button"
                            className="board-3d-skip"
                            onClick={onSkip}
                        >
                            SKIP TO AVATARS ↓
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
