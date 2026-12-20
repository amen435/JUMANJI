# Jumanji: welcome to the jungle

An original fan-made interactive movie experience inspired by Jumanji: Welcome to the Jungle (2017).
The site lets visitors enter the jungle, choose an avatar, complete a mission, and explore a Movie Guide about the film.
## Built with
- React and Vite
- React Router
- GSAP and ScrollTrigger
- JavaScript and CSS
- Oxlint
## Run locally
```bash
npm install
npm run dev
```
Useful commands:
```bash
npm run build
npm run preview
npm run lint
```
## The experience
The main Journey is 
1. cinematic board opening
2. Avatar slection
3. Character introduction
4. movie overview
5. Nigel's game introduction
6. mission One
7. Mission complete

The Movie Guide is a separate informational page. Opening it does not restart the adventure, and the visitor can return to the route they came from.
## How it works
The opening board uses 108 WebP frames in `public/frames/`. The frames load progressively and are controlled by scroll position with GSAP ScrollTrigger. Reduced-motion users receive a calmer static frame.
Music and jungle ambience are managed by one shared `AudioProvider`. Audio starts only after the visitor uses the sound control, which respects browser autoplay rules.
The current avatar and adventure progress live in React state. Refreshing the page resets that in-memory progress.
## Project folders
```text
src/component/   Main experience screens and shared components
src/styles/      Shared styles
public/frames/   Board animation frames
public/image/    Movie and character images
public/audio/    Music and jungle ambience
```
## Credits
This is a fan-made educational project. Jumanji and related movie properties belong to their respective rights holders.
The Movie Guide includes promotional artwork and character imagery for context. Credits and source links are included on the page. The Kualoa Ranch image is by THX0477 and is licensed under CC BY 2.0 via Wikimedia Commons.
## Current limitations
- Adventure progress is not saved after a full refresh.
- Audio depends on browser permission after user interaction.
- The board opening loads multiple image frames.
## Transparency

This is an original fan-made project and is not affiliated with, endorsed by, or produced by Sony Pictures, the filmmakers, actors, or any official Jumanji production team.

AI tools were used during development for debugging learning,accessibility suggestions like photos and details about the movie, documentation support, and design feedback. The project direction, except debugged code i write in my own, designing, user workflow and final submission were handled by me.

AI-generated visual asset: I used Kling AI 4.0 to generate the original cinematic board-opening video but the photos are real photos not generated photos. I then extracted the video into 108 WebP frames and implemented them as an interactive, scroll-controlled animation using React, HTML Canvas, GSAP, and ScrollTrigger. The original footage was AI-generated, while the frame-based rendering, scroll interaction, loading system, and additional visual effects were implemented in my project.