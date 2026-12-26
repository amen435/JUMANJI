import { useEffect, useState } from "react";
import {
    BrowserRouter,
    Link,
    Navigate,
    Route,
    Routes,
    useLocation,
    useNavigate,
} from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import HeroBoard from "./component/Board/HeroBoard";
import AvatarSelection from "./component/AvatarSelection/AvatarSelection";
import CharacterIntroduction from "./component/CharacterIntroduction/CharacterIntroduction";
import MovieOverview from "./component/MovieOverview/MovieOverview";
import GameIntroduction from "./component/GameIntroduction/GameIntroduction";
import MissionOne from "./component/MissionOne/MissionOne";
import MissionComplete from "./component/MissionComplete/MissionComplete";
import MovieGuide from "./component/MovieGuide/MovieGuide";
import Navbar from "./component/Shared/Navbar";
import { AudioProvider } from "./component/Shared/AudioController";

import "./styles/routes.css";

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "auto",
        });
    }, [pathname]);

    return null;
}

function PageLayout({
    currentStage,
    backTo,
    children,
}) {
    return (
        <>
            <Navbar
                currentStage={currentStage}
                backTo={backTo}
            />

            {children}
        </>
    );
}

function HomePage() {
    return (
        <>
            <HeroBoard />

            <div className="home-continue">
                <Link to="/avatar">
                    BEGIN YOUR ADVENTURE <span>→</span>
                </Link>

                <Link
                    to="/movie-guide"
                    state={{ returnTo: "/avatar" }}
                >
                    EXPLORE THE MOVIE <span>→</span>
                </Link>
            </div>
        </>
    );
}

function AppRoutes() {
    const navigate = useNavigate();
    const [selectedAvatar, setSelectedAvatar] = useState(null);

    const handleAvatarSelect = (avatar) => {
        setSelectedAvatar(avatar);
        navigate("/character");
    };

    const handlePlayAgain = () => {
        setSelectedAvatar(null);
        navigate("/avatar");
    };

    return (
        <>
            <ScrollToTop />

            <Routes>
                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/avatar"
                    element={
                        <PageLayout
                            currentStage="avatar"
                            backTo="/"
                        >
                            <AvatarSelection
                                onSelect={handleAvatarSelect}
                            />
                        </PageLayout>
                    }
                />

                <Route
                    path="/character"
                    element={
                        selectedAvatar ? (
                            <PageLayout
                                currentStage="character"
                                backTo="/avatar"
                            >
                                <CharacterIntroduction
                                    avatar={selectedAvatar}
                                    onContinue={() =>
                                        navigate("/movie")
                                    }
                                />
                            </PageLayout>
                        ) : (
                            <Navigate
                                to="/avatar"
                                replace
                            />
                        )
                    }
                />

                <Route
                    path="/movie"
                    element={
                        <PageLayout
                            currentStage="movie"
                            backTo="/character"
                        >
                            <MovieOverview
                                onContinue={() =>
                                    navigate("/game")
                                }
                                onExplore={() =>
                                    navigate("/movie-guide", {
                                        state: {
                                            returnTo: "/movie",
                                        },
                                    })
                                }
                            />
                        </PageLayout>
                    }
                />
                <Route
                    path="/movie-guide"
                    element={
                        <PageLayout currentStage="movie" backTo="/movie">
                        <MovieGuide />
                        </PageLayout>
                    }
                />
                <Route
                    path="/game"
                    element={
                        <PageLayout
                            currentStage="game"
                            backTo="/movie"
                        >
                            <GameIntroduction
                                onContinue={() =>
                                    navigate("/mission")
                                }
                            />
                        </PageLayout>
                    }
                />

                <Route
                    path="/mission"
                    element={
                        <PageLayout
                            currentStage="mission"
                            backTo="/game"
                        >
                            <MissionOne
                                onContinue={() =>
                                    navigate(
                                        "/mission-complete"
                                    )
                                }
                            />
                        </PageLayout>
                    }
                />

                <Route
                    path="/mission-complete"
                    element={
                        <PageLayout
                            currentStage="mission-two"
                            backTo="/mission"
                        >
                            <MissionComplete
                                onPlayAgain={handlePlayAgain}
                            />
                        </PageLayout>
                    }
                />

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/"
                            replace
                        />
                    }
                />
            </Routes>
        </>
    );
}

export default function App() {
    return (
        <AudioProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
            <Analytics />
        </AudioProvider>
    );
}