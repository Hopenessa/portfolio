import {ProjectSection, ProjectsGrid, ProjectsTitle} from "./Projects.styles.ts";
import {Container} from "../Shared/Container.ts";
import {FlexWrapper} from "../Shared/FlexWrapper.ts";
import {Card} from "../Shared/Card/Card.tsx";
import FilmTheatreImage from "../../assets/images/FilmTheatrePortfolio.webp";
import GoldenMustangImage from "../../assets/images/GoldenMustangStudio.webp";
import WoodlandKreaturesImage from "../../assets/images/WoodlandKreatures.webp";
import {MotionFade as Fade} from "../Shared/MotionFade.tsx";

const projects = [
    {
        image: GoldenMustangImage,
        title: "Golden Mustang Studio",
        highlight: "A tattoo studio site with a curated gallery, live availability, and booking managed through a private dashboard and Telegram.",
        caseStudy: {
            challenge: "Show Grace Darling’s gothic tattoo work and make it easy to request a consultation or a session.",
            work: "Designed the responsive site and zoomable gallery, built the booking API and studio dashboard, and integrated Telegram notifications.",
            result: "Clients can check available times and send a request. The studio manages its schedule and requests in one place."
        },
        description: "A custom full-stack website for Golden Mustang Studio. The responsive gallery shows tattoo work at full size with zoom and keyboard navigation. Clients can see live availability and request a session or consultation. A private dashboard manages the studio’s calendar and requests, with Telegram notifications and appointment reminders.",
        techStack: "React, TypeScript, styled-components, Vite, Node.js, SQLite, Telegram Bot API, Cloudflare Turnstile, Nginx.",
        liveUrl: "https://goldenmustangstudio.com/",
        codeUrl: "https://github.com/Hopenessa/tattoo-studio-fullstack-demo",
        liveLabel: "Live Website",
        codeLabel: "View Demo Code",
        codeNote: "Links to the demo repository."
    },
    {
        image: WoodlandKreaturesImage,
        title: "Woodland Kreatures",
        highlight: "An enchanted woodland portfolio with a bespoke illustrated atmosphere and an interactive art doll gallery.",
        caseStudy: {
            challenge: "Give handmade art dolls a distinctive home where visitors can explore the creator’s work.",
            work: "Designed the website and custom background, built the responsive gallery, firefly effects, and keyboard-friendly image viewer.",
            result: "An atmospheric portfolio with an automatic gallery and navigation adapted for mobile screens."
        },
        description: "A portfolio website for an art doll creator, designed and built from scratch around an enchanted woodland theme. Features a custom background created specifically for the project, softly twinkling fireflies, an automatic gallery, and an image viewer with keyboard navigation. Includes a responsive layout and mobile navigation.",
        techStack: "React, TypeScript, styled-components, Vite.",
        liveUrl: "https://hopenessa.github.io/Woodland_Kreatures/",
        codeUrl: "https://github.com/Hopenessa/Woodland_Kreatures"
    },
    {
        image: FilmTheatreImage,
        title: "Film & Theatre Portfolio",
        highlight: "A cinematic director and writer portfolio with film showcases and a comfortable, adjustable PDF script reader.",
        caseStudy: {
            challenge: "Present film and theatre work alongside scripts that visitors can read directly on the website.",
            work: "Created the graphite-and-gold design, responsive film showcase, and PDF reader with zoom and reading adjustments.",
            result: "A portfolio combining films and screenplays, with keyboard navigation, screen reader support, and SEO metadata."
        },
        description: "A portfolio for a film and theatre director and writer, designed and built from scratch with a cinematic graphite-and-gold palette. Features a responsive layout, an interactive film showcase, and a PDF script reader with fullscreen viewing, zoom, and reading adjustments. Includes subtle animations, keyboard navigation, screen reader support, and SEO metadata.",
        techStack: "React, TypeScript, styled-components, Vite, PDF.js.",
        liveUrl: "https://hopenessa.github.io/grace_films_portfolio/",
        codeUrl: "https://github.com/Hopenessa/grace_films_portfolio"
    },

];


export default function Projects(): JSX.Element {
    return (
        <ProjectSection id="projects">
            <Container>
                <FlexWrapper $direction="column">
                    <ProjectsTitle>Projects</ProjectsTitle>
                    <ProjectsGrid>
                        {projects.map((project, index) => (
                            <Fade key={project.title} duration={700} triggerOnce>
                                <Card {...project} featured={index === 0} />
                            </Fade>
                        ))}
                    </ProjectsGrid>
                </FlexWrapper>
            </Container>
        </ProjectSection>
    );
}
