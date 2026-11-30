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
        highlight: "A tattoo artist’s portfolio with online booking, a secure admin dashboard, and a Telegram booking assistant.",
        caseStudy: {
            challenge: "Present the artist’s work and let clients arrange sessions and consultations online.",
            work: "Created the visual design, responsive frontend, booking backend, admin dashboard, and Telegram integration.",
            result: "A live website bringing the portfolio, availability, booking requests, and appointment management together."
        },
        description: "A custom tattoo artist’s portfolio, designed and built from scratch with a complete appointment management system. Features a responsive layout, an interactive gallery, session booking, consultation requests, and live availability. Includes a secure admin dashboard and a Telegram bot for booking notifications, confirmations, rescheduling, and reminders.",
        techStack: "React, TypeScript, styled-components, Vite, Node.js, SQLite, Telegram Bot API.",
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
                        <Fade cascade
                              damping={0.2}
                              duration={700}
                              triggerOnce>
                            {projects.map(project => (
                                <Card key={project.title} {...project} />
                            ))}
                        </Fade>
                    </ProjectsGrid>
                </FlexWrapper>
            </Container>
        </ProjectSection>
    );
}
