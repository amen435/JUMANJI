import { useLocation, useNavigate } from "react-router-dom";
import "./MovieGuide.css";

const teenCharacters = [
    {
        name: "Spencer Gilpin",
        actor: "Alex Wolff",
        description:
            "A thoughtful and intelligent teenager who enters Jumanji unsure of himself. Spencer must discover courage beyond his physical appearance.",
        image: "/image/movie-guide/teen-spencer.jpg",  
    },
    {
        name: 'Anthony "Fridge" Johnson',
        actor: "Ser'Darius Blain",
        description: 
            "A talented athlete whose confidence is challenged when he becomes much smaller inside the game.",
        image: "/image/movie-guide/teen-fridge.jpg", 
    },
    {
        name: "Martha Kaply",
        actor: "Morgan Turner",
        description:
            "A sharp and independent student who initially keeps people at a distance but becomes one of the team's strongest members.",
        image: "/image/movie-guide/teen-martha.jpg",
    },
    {
        name:"Bethany Walker",
        actor: "Madison Iseman",
        description:
            "A popular student forced to look beyond appearances after entering Jumanji and experiencing life from a completely different perspective.",
        image: "/image/movie-guide/teen-bethany.jpg",
    },
];

const avatarCharacters = [
    {
        name: "Dr. Smolder Bravestone",
        player: "Spencer's avatar",
        actor: "Dwayne Johnson",
        description:
            "A fearless explorer with extraordinary strength, leadership, and a legendary reputation inside Jumanji.",
        image: "/image/movie-guide/avatar-bravestone.jpg",
    },
    {
        name: "Franklin “Moose” Finbar",
        player: "Fridge's avatar",
        actor: "Kevin Hart",
        description:
            "A zoologist and weapons specialist whose knowledge of animals becomes essential to the team's survival.",
        image: "/image/movie-guide/avatar-finbar.jpg",
    },
    {
        name: "Professor Sheldon “Shelly” Oberon",
        player: "Bethany's avatar",
        actor: "Jack Black",
        description: 
            "A map expert and cartographer whose knowledge helps that group understand the dangerous world around them.",
        image: "/image/movie-guide/avatar-oberon.jpg",
    },
    {
        name: "Ruby Roundhouse",
        player: "Martha's avatar",
        actor: "Karen Gillan",
        description: 
            "A skilled fighter and martial artist whose abilities make her one of the game's most capable adventurers.",
        image: "/image/movie-guide/avatar-ruby.jpg",   
    },
];

const supportingCharacters = [
    {
        name: "Nigel Billingsley",
        actor: "Rhys Darby",
        role: "Jumanji's guide",
        description:
            "Nigel guides the players through the jungle and explains the mission they must complete to escape the game.",
    },
    {
        name: "Russel Van Pelt",
        actor: "Bobby Cannavale",
        role: "The game's antagonist",
        description:
            "Van Pelt is a dangerous warlord who controls the jungle and stands between the players and their freedom.",
    },
    {
        name: "Alex Vreeke",
        actor: "Nick Jonas",
        role: "A trapped player",
        description:
            "Alex is a former player who has spent years inside Jumanji and becomes an important part of the group's journey.",
    },
    {
        name: "Older Alex Vreeke",
        actor: "Colin Hanks",
        role: "Alex in the real world",
        description:
            "Alex's older identity connects the events inside Jumanji to the real world and reveals how long the game has affected him.",
    },
];

export default function MovieGuide() {
    const location = useLocation();
    const navigate = useNavigate();

    const returnTo = location.state?.returnTo || "/avatar";
    const handleBackToAdventure = () => {
        navigate(returnTo);
    };

    return (
        <main className="movie-guide">
            <section className="movie-guide-hero" aria-labelledby="movie-guide-title">
                <div className="movie-guide-hero-content">
                    <p className="movie-guide-kicker">THE FILM GUIDE</p>

                    <h1 id="movie-guide-title">JUMANJI</h1>

                    <p className="movie-guide-subtitle">WELCOME TO THE JUNGLE</p>
                    <p className="movie-guide-introduction">
                        Four teenagers. One forgotten game. A jungle that refuses to play by ordinary rules.
                    </p>

                    <div className="movie-guide-meta" aria-label="Movie information">
                        <span>2017</span>
                        <span>Action Adventure</span>
                        <span>PG-13</span>
                        <span>119 Minutes</span>
                    </div>

                    <a className="movie-guide-scroll-link" href="#movie-introduction">
                        Explore the film
                        <span aria-hidden="true">↓</span>
                    </a>
                </div>
            </section>

        <section
            className="movie-guide-section movie-guide-intro-section"
            id="movie-introduction"
            aria-labelledby="introduction-title"
      >
        <div className="movie-guide-section-heading">
          <p className="movie-guide-kicker">ENTER THE GAME</p>
          <h2 id="introduction-title">A jungle adventure with a new set of rules</h2>
        </div>

        <div className="movie-guide-intro-layout">
          <div className="movie-guide-copy">
            <p>
              In Jumanji: Welcome to the Jungle, four teenagers discover an
              old video game console during detention. When they start the
              game, they are pulled into a dangerous jungle world and placed
              inside the bodies of the avatars they selected.
            </p>

            <p>
              Their survival depends on working together, understanding their
              new abilities, and accepting the parts of themselves they tried
              to hide in the real world.
            </p>
          </div>

          <div className="movie-guide-facts">
            <div>
              <span>Director</span>
              <strong>Jake Kasdan</strong>
            </div>

            <div>
              <span>Studio</span>
              <strong>Columbia Pictures</strong>
            </div>

            <div>
              <span>Music</span>
              <strong>Henry Jackman</strong>
            </div>

            <div>
              <span>Release</span>
              <strong>December 20, 2017</strong>
            </div>
          </div>
        </div>
      </section>

      <section
        className="movie-guide-section"
        aria-labelledby="teenagers-title"
      >
        <div className="movie-guide-section-heading">
          <p className="movie-guide-kicker">THE PLAYERS</p>
          <h2 id="teenagers-title">Before they entered Jumanji</h2>
          <p>
            Four very different teenagers are forced to face the game together.
          </p>
        </div>

        <div className="movie-guide-character-grid">
          {teenCharacters.map((character) => (
            <article className="movie-guide-character" key={character.name}>
              <div className="movie-guide-character-image">
                <img
                  src={character.image}
                  alt={`${character.name}, played by ${character.actor}`}
                  loading="lazy"
                />
              </div>

              <div className="movie-guide-character-content">
                <p className="movie-guide-character-label">REAL WORLD</p>
                <h3>{character.name}</h3>
                <p className="movie-guide-actor">{character.actor}</p>
                <p>{character.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="movie-guide-section movie-guide-avatar-section"
        aria-labelledby="avatars-title"
      >
        <div className="movie-guide-section-heading">
          <p className="movie-guide-kicker">THE AVATARS</p>
          <h2 id="avatars-title">The bodies they must survive in</h2>
          <p>
            Inside the game, identity becomes part of the challenge.
          </p>
        </div>

        <div className="movie-guide-avatar-grid">
          {avatarCharacters.map((character) => (
            <article className="movie-guide-avatar" key={character.name}>
              <div className="movie-guide-avatar-image">
                <img
                  src={character.image}
                  alt={`${character.name}, played by ${character.actor}`}
                  loading="lazy"
                />
              </div>

              <div className="movie-guide-avatar-content">
                <p className="movie-guide-character-label">
                  {character.player}
                </p>

                <h3>{character.name}</h3>

                <p className="movie-guide-actor">{character.actor}</p>

                <p>{character.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
          <section
            className="movie-guide-section movie-guide-supporting-section"
            aria-labelledby="supporting-cast-title"
        >
        <div className="movie-guide-section-heading">
            <p className="movie-guide-kicker">BEYOND THE PLAYERS</p>

            <h2 id="supporting-cast-title">
                The people who shape the game
            </h2>

            <p>
                Some characters enter the jungle as guides, enemies, or
                unfinished stories from the past.
            </p>
        </div>

        <div className="movie-guide-supporting-list">
            {supportingCharacters.map((character) => (
                <article
                    className="movie-guide-supporting-item"
                    key={character.name}
                >
                    <div>
                        <p className="movie-guide-character-label">
                            {character.role}
                        </p>

                        <h3>{character.name}</h3>
                    </div>

                    <p className="movie-guide-actor">
                        {character.actor}
                    </p>

                    <p>
                        {character.description}
                    </p>
                </article>
            ))}
        </div>
        </section>

        <section
            className="movie-guide-section movie-guide-production-section"
            aria-labelledby="production-title"
        >
            <div className="movie-guide-section-heading">
                <p className="movie-guide-kicker">BEHIND THE ADVENTURE</p>

                <h2 id="production-title">
                    Building the world of Jumanji
                </h2>

                <p>
                    The film combines practical locations, digital environments,
                    adventure filmmaking, and a video-game-inspired visual language.
                </p>
            </div>

            <div className="movie-guide-production-layout">
                <div className="movie-guide-production-intro">
                    <p>
                        Directed by Jake Kasdan, the film reimagines Jumanji as a
                        video game while preserving the mystery and danger associated
                        with the original story.
                    </p>

                    <p>
                        The production blends jungle locations, large-scale action,
                        visual effects, creature work, and comedic performances from
                        an ensemble cast.
                    </p>
                </div>

                <dl className="movie-guide-production-details">
                    <div>
                        <dt>Director</dt>
                        <dd>Jake Kasdan</dd>
                    </div>

                    <div>
                        <dt>Screenwriters</dt>
                        <dd>
                            Chris McKenna, Erik Sommers, Scott Rosenberg,
                            and Jeff Pinkner
                        </dd>
                    </div>

                    <div>
                        <dt>Production Companies</dt>
                        <dd>
                            Columbia Pictures, Seven Bucks Productions,
                            Matt Tolmach Productions, and Radar Pictures
                        </dd>
                    </div>

                    <div>
                        <dt>Cinematography</dt>
                        <dd>Gyula Pados</dd>
                    </div>

                    <div>
                        <dt>Editing</dt>
                        <dd>Steve Edwards and Mark Helfrich</dd>
                    </div>

                    <div>
                        <dt>Original Music</dt>
                        <dd>Henry Jackman</dd>
                    </div>

                    <div>
                        <dt>Production Design</dt>
                        <dd>Owen Paterson</dd>
                    </div>
                </dl>
            </div>
        </section>

        <section
            className="movie-guide-section movie-guide-location-section"
            aria-labelledby="locations-title"
        >
            <div className="movie-guide-section-heading">
                <p className="movie-guide-kicker">REAL-WORLD JUMANJI</p>

                <h2 id="locations-title">
                    Where the jungle was filmed
                </h2>

                <p>
                    The fictional world of Jumanji was created from real landscapes,
                    production sets, and visual effects.
                </p>
            </div>

            <div className="movie-guide-location-layout">
                <figure className="movie-guide-location-feature">
                    <img
                        src="/image/movie-guide/kualoa-ranch.jpg"
                        alt="Kualoa Ranch in Oahu, Hawaii, used during Jumanji filming"
                        loading="lazy"
                    />

                    <figcaption>
                        Kualoa Ranch, Oahu, Hawaii
                    </figcaption>
                </figure>

                <div className="movie-guide-location-list">
                    <article>
                        <p className="movie-guide-character-label">
                            HAWAII
                        </p>

                        <h3>Kualoa Ranch</h3>

                        <p>
                            The dramatic valleys, ridges, and tropical landscapes of
                            Kualoa Ranch helped represent the dangerous jungle world
                            of Jumanji.
                        </p>
                    </article>

                    <article>
                        <p className="movie-guide-character-label">
                            HAWAII
                        </p>

                        <h3>Oahu</h3>

                        <p>
                            Several outdoor sequences used Oahu's natural terrain to
                            create the scale and atmosphere of the game world.
                        </p>
                    </article>

                    <article>
                        <p className="movie-guide-character-label">
                            UNITED STATES
                        </p>

                        <h3>Atlanta, Georgia</h3>

                        <p>
                            Atlanta production facilities and locations were used for
                            interior scenes, controlled sets, and additional filming.
                        </p>
                    </article>
                </div>
            </div>
        </section>

        <section
            className="movie-guide-section movie-guide-story-section"
            aria-labelledby="story-title"
        >
        <div className="movie-guide-section-heading">
            <p className="movie-guide-kicker">THE STORY</p>

            <h2 id="story-title">
                A game that plays back
            </h2>

            <p>
                Four teenagers enter Jumanji as strangers and emerge as a team.
            </p>
        </div>

        <div className="movie-guide-story-layout">
            <div className="movie-guide-story-copy">
                <p>
                    Spencer Gilpin, Anthony “Fridge” Johnson, Martha Kaply,
                    and Bethany Walker are sent to detention together. While
                    cleaning an old school storage room, they discover a
                    forgotten video game console containing a game called Jumanji.
                </p>

                <p>
                    When they start the game, each teenager is transported into
                    the jungle and placed inside the avatar they selected.
                    Spencer becomes Dr. Smolder Bravestone, Fridge becomes
                    Franklin Finbar, Bethany becomes Professor Sheldon Oberon,
                    and Martha becomes Ruby Roundhouse.
                </p>

                <p>
                    The group discovers that Jumanji is not an ordinary video
                    game. They have limited lives, unusual strengths and
                    weaknesses, and a dangerous mission that must be completed
                    if they want to return home.
                </p>

                <p>
                    Guided by Nigel Billingsley, they learn that the jungle is
                    controlled by the dangerous warlord Russel Van Pelt. To escape
                    the game, they must recover the stolen jewel and return it to
                    the jaguar statue at the heart of Jumanji.
                </p>

                <p>
                    Their journey takes them through dangerous jungle terrain,
                    aircraft chases, wild animals, hidden temples, and personal
                    conflicts. Each challenge forces them to understand their
                    avatar abilities while confronting their own insecurities.
                </p>

                <p>
                    By trusting one another and accepting their differences, the
                    four players face the final danger together. Their experience
                    changes how they see themselves and each other after returning
                    home.
                </p>
            </div>

            <aside className="movie-guide-spoiler-note">
                <strong>SPOILER WARNING</strong>

                <p>
                    This section reveals major story events, avatar identities,
                    the central mission, and the final challenge.
                </p>
            </aside>
        </div>
    </section>
    <section
        className="movie-guide-section movie-guide-legacy-section"
        aria-labelledby="legacy-title"
    >
        <div className="movie-guide-section-heading">
            <p className="movie-guide-kicker">THE LEGACY</p>

            <h2 id="legacy-title">
                A new generation enters the game
            </h2>

            <p>
                The 2017 film transformed the original Jumanji concept into a
                modern video-game adventure.
            </p>
        </div>

        <div className="movie-guide-legacy-layout">
            <div className="movie-guide-legacy-copy">
                <p>
                    Jumanji: Welcome to the Jungle connected the mystery of the
                    original franchise with a new group of characters, new rules,
                    and a different kind of adventure.
                </p>

                <p>
                    The film became a major commercial success and helped establish
                    a new direction for the franchise. Its story continued in
                    Jumanji: The Next Level, released in 2019.
                </p>

                <p>
                    Rather than repeating the original film, this installment
                    placed the characters inside the game itself and used their
                    avatar transformations to explore identity, friendship, and
                    personal growth.
                </p>
            </div>

            <dl className="movie-guide-legacy-facts">
                <div>
                    <dt>Release</dt>
                    <dd>December 20, 2017</dd>
                </div>

                <div>
                    <dt>Runtime</dt>
                    <dd>119 minutes</dd>
                </div>

                <div>
                    <dt>MPAA Rating</dt>
                    <dd>PG-13</dd>
                </div>

                <div>
                    <dt>Worldwide Box Office</dt>
                    <dd>$962.5 million</dd>
                </div>

                <div>
                    <dt>Follow-up Film</dt>
                    <dd>Jumanji: The Next Level</dd>
                </div>
            </dl>
        </div>

        <div className="movie-guide-source-note">
            <p>
                Sources:{" "}
                <a
                    href="https://www.boxofficemojo.com/release/rl3095234049/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Box Office Mojo, opens in a new tab"
                >
                    Box Office Mojo
                </a>
                {" · "}
                <a
                    href="https://www.rottentomatoes.com/m/jumanji_welcome_to_the_jungle"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Rotten Tomatoes, opens in a new tab"
                >
                    Rotten Tomatoes
                </a>
                {" · "}
                <a
                    href="https://www.sonypictures.com/movies/jumanjiwelcometothejungle"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Sony Pictures, opens in a new tab"
                >
                    Sony Pictures
                </a>
            </p>
        </div>
    </section>

      <section
        className="movie-guide-closing"
        aria-labelledby="closing-title"
      >
        <div className="movie-guide-closing-content">
          <p className="movie-guide-kicker">THE GAME IS WAITING</p>

          <h2 id="closing-title">Ready to return to the jungle?</h2>

          <p>
            Your adventure progress remains exactly where you left it.
          </p>

          <div className="movie-guide-attribution">
            <p>
              Promotional artwork © Columbia Pictures Industries, Inc.
            </p>

            <p>
              Kualoa Ranch image by THX0477, licensed under CC BY 2.0
              via Wikimedia Commons.
            </p>

            <p>
              Character stills sourced from IMDb media pages.
            </p>
          </div>

          <button
            className="movie-guide-back-button"
            type="button"
            onClick={handleBackToAdventure}
          >
            BACK TO ADVENTURE
          </button>
        </div>
      </section>
    </main>
  );
}
